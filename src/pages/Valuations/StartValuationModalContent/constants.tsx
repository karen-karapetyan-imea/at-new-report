import { DocumentType } from '../../Artworks/constants';

export const Steps = ['Start', 'Type', 'Select', 'Confirm'];

export const HeaderStepDescriptions = [
  'Start Valuation',
  'Select artwork type',
  'Select artwork',
  'Select Valuation type and start',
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
