/**
 * Starts a live tracking session for this work, as the old "Live Tracking Dashboard" suggestion did:
 * a confirm, then a session named "Tracking-<title>" (numbered when the name is taken), then the
 * tracking dashboard. Rendered as a button with the caller's class, so the verdict card and the
 * sticky bar each keep their own look.
 */
import { useNavigate } from 'react-router-dom';
import { ReactNode, useState } from 'react';
import { toast } from 'react-toastify';

import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { isValidNameCheck, createTracking } from '/src/services/trackingService';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { VIEWER } from '/src/constants';

export const StartTracking = ({ className, children }: { children: ReactNode; className: string; }) => {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const { singleArtworkData } = useSingleArtworkContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();
  const navigate = useNavigate();

  const start = async () => {
    setBusy(true);
    try {
      const title = `Tracking-${singleArtworkData.title}`;
      for (let i = 0; ; i++) {
        const name = i === 0 ? title : `${title}${i}`;
        const { data } = await isValidNameCheck(name);
        if (data) {
          await createTracking({ artworkId: singleArtworkData.id, trackingType: 'ARTWORK', sessionName: name, collectionId: '' });
          navigate('/trading');
          break;
        }
      }
    } catch (error) {
      console.error(error);
      toast.error('Please Try Again');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button disabled={currentWorkspaceUserRole === VIEWER} onClick={() => setOpen(true)} className={className} type="button">
        {children}
      </button>
      <CommonDialog
        dialogContent={<div>Start live tracking for this work?</div>}
        handleCloseDialog={() => setOpen(false)}
        confirmAction={start}
        buttonColor="primary"
        isOpenDialog={open}
        confirmText="Yes"
        isLoading={busy}
        cancelText="No"
      />
    </>
  );
};
