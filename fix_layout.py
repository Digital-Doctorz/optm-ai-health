with open('G:\Personal Folder\OPTM -Website\optm-ai-health\src\Layout.jsx', 'r') as f:
    content = f.read()

# Old string - exact content from lines 352-359 (0-indexed: 351-358)
old = '              {/* Spacer */}\n              <div className="flex-1" />\n\n\n\n            </div>\n          </div>\n        </div>\n'

# New string - the Our Clinics Dropdown component (matching user's exact specification)
new = '''{/* Spacer */}
              <div className="flex-1" />

              {/* Our Clinics Dropdown — right side of nav bar */}
              <div className="relative flex items-center h-full" onMouseEnter={() => handleOpenMenu('locations')} onMouseLeave={handleCloseMenu}>
                <button
                  onClick={() => setActiveMenu(activeMenu === 'locations' ? null : 'locations')}
                  className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shadow-sm"
                  aria-expanded={activeMenu === 'locations'>
                  {t('nav.ourClinics')} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === 'locations' ? 'rotate-180' : ''}`} />
                </button>
                {activeMenu === 'locations' && (
                  <div className="absolute top-full right-0 mt-1 w-64 bg-white rounded-xl shadow-2xl ring-1 ring-black/5 z-[70] p-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-green-600 mb-3 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      {t('nav.clinicLocations')}
                    </h3>
                    <ul className="space-y-1">
                      {locations.map((loc) => (
                        <li key={loc.href}>
                          <Link to={loc.href} onClick={() => setActiveMenu(null)}
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors font-medium">
                            {loc.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

      </nav>'''

print('Old string length:', len(old))
print('New string length:', len(new))

# Check if old is in content
if old in content:
    print('Old string FOUND in content')
    new_content = content.replace(old, new)
    with open('G:\Personal Folder\OPTM -Website\optm-ai-health\src\Layout.jsx', 'w') as f:
        f.write(new_content)
    print('Success! Replaced.')
else:
    print('Old string NOT found!')
    # Debug: show surrounding lines
    lines = content.split('\n')
    for i in range(350, 363):
        print(f'Line {i+1}: {repr(lines[i])}')