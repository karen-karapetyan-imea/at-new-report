import { useState } from 'react';

import { EnterVariant } from './sx';

/**
 * Enter variant for the body of a wizard: a later step slides in from the right, an earlier one from
 * the left. The step the wizard opens on keeps the plain `fadeUp`, because the modal is still opening.
 */
export const useStepEnterVariant = (step: number): EnterVariant => {
  const [state, setState] = useState<{ variant: EnterVariant; step: number }>({ variant: 'fadeUp', step });

  if (state.step !== step) {
    setState({ variant: step > state.step ? 'slideLeft' : 'slideRight', step });
  }

  return state.variant;
};
