import React, { useState } from 'react';
import { Eye, Code, ExternalLink, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function EmbeddedArtifact({ embedCode, title = "Interactive Content" }) {
  const [showCode, setShowCode] = useState(false);
  
  // Security check for iframe sources
  const isSecureEmbed = (code) => {
    const allowedDomains = [
      'claude.site',
      'codepen.io', 
      'youtube.com',
      'vimeo.com',
      'docs.google.com'
    ];
    
    const srcMatch = code.match(/src="([^"]+)"/);
    if (!srcMatch) return false;
    
    const src = srcMatch[1];
    return allowedDomains.some(domain => src.includes(domain));
  };

  if (!embedCode) {
    return (
      <div className="bg-gray-100 rounded-lg p-8 text-center">
        <p className="text-gray-500">No embed code provided</p>
      </div>
    );
  }

  const isSecure = isSecureEmbed(embedCode);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Eye className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-600">Interactive Content</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {isSecure && (
              <div className="flex items-center text-green-600 text-sm">
                <Shield className="w-4 h-4 mr-1" />
                <span>Secure</span>
              </div>
            )}
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowCode(!showCode)}
            >
              <Code className="w-4 h-4 mr-2" />
              {showCode ? 'Hide Code' : 'View Code'}
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {showCode ? (
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Embed Code:</h4>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
              <code>{embedCode}</code>
            </pre>
            <div className="flex items-center justify-between pt-2">
              <p className="text-sm text-gray-600">
                You can copy this code to embed the content elsewhere.
              </p>
              <Button
                onClick={() => navigator.clipboard.writeText(embedCode)}
                variant="outline"
                size="sm"
              >
                Copy Code
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {isSecure ? (
              <div
                className="w-full bg-gray-50 rounded-lg overflow-hidden"
                dangerouslySetInnerHTML={{ __html: embedCode }}
              />
            ) : (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Shield className="w-5 h-5 text-yellow-600" />
                  <h4 className="font-semibold text-yellow-800">Security Notice</h4>
                </div>
                <p className="text-yellow-700 text-sm mb-3">
                  This embed code contains content from an unverified source. For your security, please review the code before viewing.
                </p>
                <Button
                  onClick={() => setShowCode(true)}
                  variant="outline"
                  size="sm"
                  className="border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                >
                  Review Code First
                </Button>
              </div>
            )}
            
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-2">Powered by Claude AI Artifacts</p>
              <div className="flex items-center justify-center space-x-4">
                <a 
                  href="https://claude.ai" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Learn about Claude AI
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}