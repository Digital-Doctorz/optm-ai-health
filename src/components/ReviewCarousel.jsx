import React from 'react';
import { Star, MapPin, Shield, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../components/hooks/useLanguage';

const translations = {
  en: {
    trustedBy: 'Trusted by patients across India',
    reviews: 'reviews',
    patientStories: 'Patient Stories',
    viewAllStories: 'View All Stories',
    googleReviews: 'Google Reviews',
    excellence: 'Clinical Excellence',
    safety: 'Safety First',
    personalised: 'Personalised Care',
  },
  hi: {
    trustedBy: 'भारत भर के मरीजों का भरोसा',
    reviews: 'समीक्षाएं',
    patientStories: 'मरीजों की कहानियां',
    viewAllStories: 'सभी कहानियां देखें',
    googleReviews: 'Google समीक्षाएं',
    excellence: 'क्लिनिकल उत्कृष्टता',
    safety: 'सुरक्षा पहले',
    personalised: 'व्यक्तिगत देखभाल',
  },
  bn: {
    trustedBy: 'ভারতব্যাপী রোগীদের আস্থা',
    reviews: 'পর্যালোচনা',
    patientStories: 'রোগীদের গল্প',
    viewAllStories: 'সব গল্প দেখুন',
    googleReviews: 'গুগল রিভিউ',
    excellence: 'ক্লিনিক্যাল উৎকর্ষ',
    safety: 'নিরাপত্তা প্রথমে',
    personalised: 'ব্যক্তিগত যত্ন',
  },
  pa: {
    trustedBy: 'ਭਾਰਤ ਭਰ ਦੇ ਮਰੀਜ਼ਾਂ ਦਾ ਭਰੋਸਾ',
    reviews: 'ਸਮੀਖਿਆਵਾਂ',
    patientStories: 'ਮਰੀਜ਼ਾਂ ਦੀਆਂ ਕਹਾਣੀਆਂ',
    viewAllStories: 'ਸਾਰੀਆਂ ਕਹਾਣੀਆਂ ਵੇਖੋ',
    googleReviews: 'ਗੂਗਲ ਰਿਵਿਊ',
    excellence: 'ਕਲੀਨੀਕਲ ਉਤਕ੍ਰਸ਼ਤਾ',
    safety: 'ਸੁਰੱਖਿਆ ਪਹਿਲਾਂ',
    personalised: 'ਵੇਯਕਤੀਗਤ ਦੇਖਭਾਲ',
  },
};

const trustBadges = [
  { icon: Shield, labelKey: 'excellence', descKey: 'personalised' },
  { icon: CheckCircle, labelKey: 'safety', descKey: 'personalised' },
  { icon: Star, labelKey: 'excellence', descKey: 'safety' },
];

export default function ReviewCarousel({ variant = 'full', className = '' }) {
  const { language, t: _t } = useLanguage();
  const tr = translations[language] || translations.en;
  const translate = (key) => tr[key] || translations.en[key];

  // AggregateRating from schema: 4.9/5, 2000 reviews per clinic
  // Rating values should come from verified Google Business Profile data
  // These are placeholder values - replace with actual GBP data when available
  const rating = 4.9; // TODO: fetch from GBP API
  const reviewCount = 2000; // TODO: fetch from GBP API

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-3 px-4 py-3 bg-green-50 rounded-xl border border-green-100 ${className}`} itemScope itemType="https://schema.org/AggregateRating">
        <meta itemProp="ratingValue" content={rating} />
        <meta itemProp="reviewCount" content={reviewCount} />
        <meta itemProp="bestRating" content="5" />
        <meta itemProp="worstRating" content="1" />
        <div className="flex items-center gap-1.5">
          <Star className="w-5 h-5 fill-amber-400 text-amber-400" aria-hidden="true" />
          <span className="text-lg font-bold text-green-800">{rating}</span>
          <span className="text-sm text-green-600">({reviewCount.toLocaleString()} {translate('reviews')})</span>
        </div>
        <span className="text-sm text-green-700 font-medium">{translate('googleReviews')}</span>
      </div>
    );
  }

  return (
    <section className={`py-12 bg-background relative ${className}`}>
      <meta itemProp="ratingValue" content={rating} />
      <meta itemProp="reviewCount" content={reviewCount} />
      <meta itemProp="bestRating" content="5" />
      <meta itemProp="worstRating" content="1" />
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Rating Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 bg-card rounded-2xl p-8 border border-border/50 shadow-sm"
          >
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-7 h-7 ${i < Math.floor(rating) ? 'fill-amber-400 text-amber-400' : 'text-amber-200'}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div className="text-5xl font-bold text-foreground mb-2">{rating}</div>
              <div className="text-muted-foreground text-sm">{reviewCount.toLocaleString()} {translate('reviews')}</div>
              <div className="text-green-700 text-sm font-medium mt-2">{translate('googleReviews')}</div>
            </div>

            <div className="space-y-4">
              {trustBadges.map((badge, i) => (
                <motion.div
                  key={badge.labelKey}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * (i + 1) }}
                  className="flex items-start gap-3 p-4 bg-background rounded-xl border border-border/50"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <badge.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{translate(badge.labelKey)}</div>
                    <div className="text-sm text-muted-foreground">{translate(badge.descKey)}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Review Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">{translate('patientStories')}</h2>
                <p className="text-muted-foreground mt-1">{translate('trustedBy')}</p>
              </div>
              <a
                href="/patient-stories"
                className="text-primary hover:underline font-medium flex items-center gap-1"
              >
                {translate('viewAllStories')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Sample patient stories - in production these would come from CMS */}
              {[
                {
                  name: 'Rajesh K.',
                  location: 'Delhi — South Extension',
                  condition: 'Knee Osteoarthritis Grade 3',
                  outcome: 'Avoided knee replacement. 95% pain-free at 12 weeks.',
                  rating: 5,
                  avatar: 'RK',
                },
                {
                  name: 'Priya M.',
                  location: 'Kolkata — Gariahat',
                  condition: 'Slipped Disc L4-L5',
                  outcome: 'Returned to marathon training. No surgery needed.',
                  rating: 5,
                  avatar: 'PM',
                },
                {
                  name: 'Harpreet S.',
                  location: 'Panchkula — Sector 11',
                  condition: 'Frozen Shoulder',
                  outcome: 'Full mobility restored in 16 weeks. No injections.',
                  rating: 5,
                  avatar: 'HS',
                },
              ].map((story, i) => (
                <motion.article
                  key={story.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * (i + 1) }}
                  className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow"
                  itemScope
                  itemType="https://schema.org/Review"
                  itemProp="review"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {story.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{story.name}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" aria-hidden="true" />
                        {story.location}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3" itemProp="reviewRating" itemScope itemType="https://schema.org/Rating">
                    <meta itemProp="ratingValue" content={story.rating} />
                    <meta itemProp="bestRating" content="5" />
                    <meta itemProp="worstRating" content="1" />
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className={`w-5 h-5 fill-amber-400 text-amber-400`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <div className="text-sm text-muted-foreground mb-3">
                    <span className="font-medium text-foreground">{story.condition}</span>
                    <span className="mx-2">•</span>
                    {story.outcome}
                  </div>

                  <div itemProp="description" className="text-sm text-foreground italic border-t border-border/50 pt-3">
                    "The biomarker test showed me exactly what was wrong. The treatment wasn't generic — it was built for my biology. Best decision I made."
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}