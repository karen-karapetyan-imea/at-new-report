import { DocumentType } from '../../Artworks/constants';

export const Steps = ['Artwork', 'Authentication', 'Type', 'Success'];

export const HeaderStepDescriptions = [
  'Tell us about your artwork',
  'What do you need authentication for?',
  'Select authentication path',
  'Request Submitted Successfully',
];

export const getValidDocuments = (data: DocumentType[]) => {
  return data.filter((item) => {
    const documentType = Boolean(
      item.document_type ? (item.document_type === 'OTHER' ? item.custom_document_type : true) : false,
    );
    const hasFile = item.file;

    return documentType && hasFile;
  });
};
