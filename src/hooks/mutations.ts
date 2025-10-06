import { generateReport } from '@/fetchers/mutations';
import { useMutation } from '@tanstack/react-query';

export const useGenerateReportMutation = () => {
  return useMutation({ mutationFn: generateReport });
};
