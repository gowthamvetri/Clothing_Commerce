import React from 'react';

export default function PageBanner({ 
  title, 
  description, 
  illustration, 
  backgroundColor = 'bg-primary',
  textColor = 'text-white',
  actionButton
}) {
  return (
    <div className={`relative w-full ${backgroundColor} border border-slate-200 rounded-[24px] overflow-hidden mb-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`}>
      <div className="flex flex-col md:flex-row items-center p-6 md:p-8 gap-6 min-h-[160px]">
        
        {/* Illustration on the left */}
        {illustration && (
          <div className="flex-shrink-0 relative">
            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl transform scale-110"></div>
            <img 
              src={illustration} 
              alt={`${title} illustration`} 
              className="relative w-32 h-32 md:w-40 md:h-40 object-contain rounded-[20px] border border-slate-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white"
            />
          </div>
        )}

        {/* Text Content */}
        <div className="flex-1 flex flex-col justify-center text-center md:text-left z-10">
          <h1 className={`text-3xl md:text-4xl font-black ${textColor} tracking-tight mb-2 uppercase drop-shadow-md`}>
            {title}
          </h1>
          {description && (
            <p className={`text-sm md:text-base ${textColor} opacity-90 font-medium max-w-xl font-sans`}>
              {description}
            </p>
          )}
        </div>

        {/* Action Button */}
        {actionButton && (
          <div className="flex-shrink-0 mt-4 md:mt-0 z-10">
            {actionButton}
          </div>
        )}
      </div>
      
      {/* Decorative brutalist shapes in background */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-black opacity-5 rounded-full blur-2xl"></div>
      <div className="absolute -bottom-10 right-1/4 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
    </div>
  );
}
