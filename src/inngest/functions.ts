import { linkedinReportAgent } from './agents';
import { inngest } from './client';

export const generateReport = inngest.createFunction(
  { id: 'generate-report' },
  { event: 'test/generate.report' },
  async ({ event }) => {
    const { output } = await linkedinReportAgent.run(JSON.stringify(event.data.report));
    return output;
  },
);
