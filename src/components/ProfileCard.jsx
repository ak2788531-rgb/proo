import React, { useCallback } from 'react';

const ProfileCardComponent = ({
  avatarUrl = '',
  miniAvatarUrl,
  name = 'Ahmed Khan',
  title = 'Creative Marketing & AI Specialist',
  status = 'Available',
  contactText = 'Hire Me',
  showUserInfo = true,
  onContactClick
}) => {
  const handleContactClick = useCallback(() => {
    onContactClick?.();
  }, [onContactClick]);

  return (
    <div className="w-full h-full">
      <div className="brutalist-card h-full w-full relative overflow-hidden bg-[var(--color-brut-bg)]">
        <img src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg" alt="India" className="absolute top-6 left-6 w-8 h-auto border-2 border-[var(--color-brut-dark)] z-20" />
        <div className="w-full h-full flex flex-col justify-end pt-12 relative z-10 bg-[var(--color-brut-yellow)]">
          <img
            className="w-full h-full object-contain object-bottom"
            src={avatarUrl}
            alt={`${name} avatar`}
            loading="lazy"
            onError={e => {
              e.target.style.display = 'none';
            }}
          />
          {showUserInfo && (
            <div className="absolute z-20 bottom-4 left-4 right-4 flex items-center justify-between bg-white border-3 border-[var(--color-brut-dark)] shadow-[4px_4px_0px_#1A1A1A] p-3">
              <div className="flex items-center gap-3">
                <div className="w-[42px] h-[42px] border-2 border-[var(--color-brut-dark)] shrink-0 bg-[var(--color-brut-bg)]">
                  <img
                    src={miniAvatarUrl || avatarUrl}
                    alt={`${name} mini avatar`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col flex-1 min-w-0 pr-1 gap-0.5 justify-center">
                  <div className="flex items-center gap-1.5 w-full">
                    <span className="text-[var(--color-brut-dark)] font-bold text-[15px] leading-tight truncate">{name}</span>
                    <svg aria-label="Verified" fill="var(--color-brut-green)" height="14" role="img" viewBox="0 0 40 40" width="14" className="shrink-0 mb-[1px]">
                      <title>Verified</title>
                      <path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z" fillRule="evenodd"></path>
                    </svg>
                  </div>
                  <div className="text-[var(--color-brut-dark)] text-[12px] font-medium leading-tight truncate">
                    {title}{title && status ? ' • ' : ''}{status}
                  </div>
                </div>
              </div>
              <button
                className="brutalist-btn px-4 py-2 text-[13px]"
                onClick={handleContactClick}
              >
                {contactText}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ProfileCard = React.memo(ProfileCardComponent);
export default ProfileCard;
