import { ArrowRightIcon, ArrowLeftIcon, SparkleIcon } from '@phosphor-icons/react';
import { CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';

import { StepActionButton } from '../Ui/StepActionButton';
import { Step5Props } from '../constants';

export const Step5 = ({ completeOnboardingLoading, onComplete, onBack }: Step5Props) => {
  const [creditCount, setCreditCount] = useState(0);

  useEffect(() => {
    const animationDuration = 1400;
    const animationStart = performance.now();
    let animationFrameId = 0;

    const tick = (currentTimestamp: number) => {
      const progress = Math.min(1, (currentTimestamp - animationStart) / animationDuration);
      const easedProgress = 1 - (1 - progress) ** 3;
      setCreditCount(Math.round(easedProgress * 100));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="arty-onboarding-step arty-onboarding-step--centered">
      <div className="arty-onboarding-step__heading-group">
        <div className="arty-onboarding-eyebrow">Step 05 — Activation</div>
        <h2 className="arty-onboarding-subtitle">You&apos;re ready to start</h2>
        <p className="arty-onboarding-copy">We&apos;ve added 100 free credits to your account.</p>
      </div>

      <div className="arty-onboarding-credits">
        <div className="arty-onboarding-credits__glow" />
        <div className="arty-onboarding-credits__card">
          <div className="arty-onboarding-credits__inner-glow" />
          <div className="arty-onboarding-credits__sparkle">
            <SparkleIcon weight="bold" size={28} />
          </div>
          <div className="arty-onboarding-eyebrow arty-onboarding-credits__eyebrow">Welcome Bonus</div>
          <div className="arty-onboarding-credits__count">{creditCount}</div>
          <div className="arty-onboarding-credits__label">Credits</div>
          <p className="arty-onboarding-credits__copy">
            Credits unlock insights like artwork valuation, market intelligence, and price predictions.
          </p>
        </div>
      </div>

      <div className="arty-onboarding-benefits">
        <div className="arty-onboarding-benefit">
          <div className="arty-onboarding-benefit__dot" />
          <div>
            <div className="arty-onboarding-benefit__title">Foundational valuation</div>
            <div className="arty-onboarding-benefit__copy">Unlock core insights on any artwork</div>
          </div>
        </div>
        <div className="arty-onboarding-benefit">
          <div className="arty-onboarding-benefit__dot arty-onboarding-benefit__dot--gold" />
          <div>
            <div className="arty-onboarding-benefit__title">Advanced unlock</div>
            <div className="arty-onboarding-benefit__copy">Full market analysis &amp; price predictions</div>
          </div>
        </div>
      </div>

      <div className="arty-onboarding-actions">
        <StepActionButton onClick={onBack} variant="ghost">
          <ArrowLeftIcon weight="bold" size={16} />
          Back
        </StepActionButton>
        <StepActionButton
          className="arty-onboarding-button--continue"
          disabled={completeOnboardingLoading}
          onClick={onComplete}
        >
          Enter Terminal
          {completeOnboardingLoading ? (
            <CircularProgress sx={{ color: 'black' }} size={18} />
          ) : (
            <ArrowRightIcon weight="bold" size={16} />
          )}
        </StepActionButton>
      </div>
    </div>
  );
};
