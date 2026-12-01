import React from 'react';

import { AboutTheGallery } from './AboutTheGallery';
import { AboutTheBuyer } from './AboutTheBuyer';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';

export const BottomPart = () => {
  const { step2Data } = useSingleVerificationContext();

  return (
    <>
      {step2Data?.saleChannel === 'DIRECT' ? (
        <AboutTheBuyer />
      ) : step2Data?.saleChannel === 'GALLERY_OR_MARKETPLACE' ? (
        <AboutTheGallery />
      ) : null}
    </>
  );
};
