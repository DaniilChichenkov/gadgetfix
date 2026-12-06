import {
  IndividualCaseHeader,
  IndividualCaseContent,
  IndividualCaseContentResult,
} from "~/pages/ourWorksInvidiualCase";

import { RepairPreFooter, RepairFaqAndGuidesSection } from "~/pages/services";

const OurWorksIndividualCase = () => {
  return (
    <>
      <IndividualCaseHeader />
      <IndividualCaseContent />
      <IndividualCaseContentResult />
      <RepairFaqAndGuidesSection />
      <RepairPreFooter />
    </>
  );
};

export default OurWorksIndividualCase;
