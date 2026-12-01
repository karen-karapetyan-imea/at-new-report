/**
 * The report's last group, "What you can do next": the app's closing sections (acquisition, the
 * suggestions, support, feedback) in the report's own look. Same actions as before: the buy or
 * listing request (Acquisition's modal), sales verification, an advisory call, the support contacts
 * and the 1-10 rating, saved 0.8 s after the last click.
 */
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';

import { RequestModalContent } from '../../Acquisition/RequestModalContent';
import { type AcquisitionType } from '../../Acquisition';
import { useM } from './util';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { getAcquisitionData } from '/src/services/trackingService';
import { setFeedbackPost } from '/src/services/artworksService';
import { VIEWER } from '/src/constants';

const CALENDLY = 'https://calendly.com/artytraders/explore-art-investment-opportunities';
const usd = (n?: number) => (n ? `$${Math.round(n).toLocaleString('en-US')}` : '');

export const NextSteps = () => {
  const M = useM();
  const navigate = useNavigate();
  const { id } = useParams();
  const { setValuationRating, singleArtworkData, valuationRating } = useSingleArtworkContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();
  const viewer = currentWorkspaceUserRole === VIEWER;
  const [acq, setAcq] = useState<AcquisitionType | null>(null);
  const [modal, setModal] = useState(false);
  const [saved, setSaved] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!singleArtworkData?.id) return;
    getAcquisitionData(singleArtworkData.id)
      .then(({ data }) => setAcq(data))
      .catch((e) => console.error(e));
  }, [singleArtworkData?.id]);
  useEffect(() => () => clearTimeout(timer.current), []);

  // saved under the route's id, as the old feedback section did
  const rate = (n: number) => {
    setValuationRating(n);
    setSaved(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      try {
        await setFeedbackPost({ valuationId: id as string, rating: n });
        setSaved(true);
      } catch (e) {
        console.error(e);
      }
    }, 800);
  };

  const listing = acq?.cta.type === 'marketplace_listing';
  const cards = [
    acq && {
      text: listing
        ? 'This valuation gives you a stronger footing to list the work on the ArtyTraders marketplace.'
        : 'Use this valuation to express buying interest; ArtyTraders helps you explore access to this work or similar ones.',
      action: (
        <button onClick={() => setModal(true)} className="ns-btn primary" disabled={viewer} type="button">
          {listing ? 'Request a marketplace listing' : 'Request to buy'}
        </button>
      ),
      title: listing ? 'List this work' : 'Buy this work',
      figure: usd(acq.valuationPrice),
      key: 'acquire',
    },
    {
      action: (
        <>
          <button onClick={() => navigate('/verifications')} className="ns-btn" disabled={viewer} type="button">
            Submit for verification
          </button>
          <a href="https://artytraders.com/verification/" rel="noopener noreferrer" className="ns-link" target="_blank">
            How it works ↗
          </a>
        </>
      ),
      text: "Have the artist's earlier sales verified: each gets a digital verification ID and certificate, which builds buyer confidence and supports future valuations.",
      title: 'Verify past sales',
      key: 'verify',
    },
    {
      action: viewer ? (
        <span aria-disabled="true" className="ns-btn">
          Book a call
        </span>
      ) : (
        <a rel="noopener noreferrer" className="ns-btn" href={CALENDLY} target="_blank">
          Book a call ↗
        </a>
      ),
      text: 'Talk the valuation through with the ArtyTraders team: positioning, a private sale, or what to do with the work next.',
      title: 'Advisory call',
      key: 'advice',
    },
  ].filter(Boolean) as { action: React.ReactNode; figure?: string; title: string; text: string; key: string }[];

  return (
    <section aria-labelledby="g-act-h" className="grp" id="g-act">
      <header className="grp-h">
        <p className="eyebrow">Next steps</p>
        <h2 id="g-act-h">What you can do next</h2>
      </header>
      <div className="grp-b">
        <div className="ns">
          <div className="ns-cards">
            {cards.map((c) => (
              <div className="ns-card" key={c.key}>
                <h3>{c.title}</h3>
                {c.figure && <p className="ns-fig">{c.figure}</p>}
                <p className="ns-text">{c.text}</p>
                <div className="ns-act">{c.action}</div>
              </div>
            ))}
          </div>
          <p className="ns-soon">
            <span>Coming soon</span> the ArtyTraders private sales network · expert review for high-value works
          </p>
          <div className="ns-foot">
            <p className="ns-support">
              Questions about this valuation? <span className="ns-mail">support@artytraders.com</span>
              <span className="ns-sep"> · </span>
              <a href="https://artytraders.com/contact-us/" rel="noopener noreferrer" target="_blank">
                Contact us ↗
              </a>
            </p>
            <div className="ns-rate">
              <p id="ns-rate-l">How useful was this valuation?</p>
              <div aria-labelledby="ns-rate-l" className="ns-scale" role="radiogroup">
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <button
                    className={valuationRating === n ? 'on' : undefined}
                    aria-checked={valuationRating === n}
                    aria-label={`${n} out of 10`}
                    onClick={() => rate(n)}
                    type="button"
                    role="radio"
                    key={n}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="ns-saved" aria-live="polite">
                {saved ? 'Thank you, your rating is saved.' : M ? '' : '1 not useful · 10 very useful'}
              </p>
            </div>
          </div>
        </div>
      </div>
      <CommonModal modalContent={<RequestModalContent setOpenModal={setModal} acquisitionData={acq} />} setOpenModal={setModal} padding="12px" width="650px" open={modal} />
    </section>
  );
};
