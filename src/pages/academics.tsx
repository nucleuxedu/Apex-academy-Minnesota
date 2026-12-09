import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import NextLink from "next/link";
import PageShell from "@/components/layout/PageShell";
import LinkCard from "@/components/sections/LinkCard";
import { exploreLinks } from "@/data/site";
import { useInquiry } from "@/components/common/InquiryDialog";

export default function AcademicsPage() {
  const { openInquiry } = useInquiry();

  return (
    <PageShell
      title="Academics - Apex Preparatory Academy of Minnesota"
      description="Faith-based college preparatory academic pathways, NCAA eligibility support, and academic recovery at Apex Preparatory Academy of Minnesota."
      showWhatSetsApart
      sidebar={<LinkCard title="Explore Apex" links={exploreLinks} />}
    >
      <Typography variant="overline" sx={{ display: "block", mb: 1, color: "text.secondary" }}>
        Faith-Based College Preparatory Education
      </Typography>
      <Typography variant="h1" sx={{ mb: 2 }}>
        Academic Excellence at Apex
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        At Apex Preparatory Academy of Minnesota, academics are the foundation of every student’s future. Our faith-based college preparatory program develops clear thinking, strong study habits, and personal ownership in a structured environment.
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Small class sizes and individualized academic placement allow faculty to meet students where they are—challenging high-achieving learners while providing structured support for students who need to strengthen their academic foundation.
      </Typography>

      <Box id="college-prep" sx={{ mb: 4 }}>
        <Typography variant="h2" sx={{ mb: 1.5 }}>
          College Preparation & NCAA Eligibility Support
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Every high school and postgraduate student receives dedicated guidance on course selection, transcript planning, college applications, and NCAA Eligibility Center requirements.
        </Typography>
        <List>
          {[
            "College-preparatory core curriculum aligned with university admissions standards",
            "Dedicated NCAA eligibility tracking and core-course advising for student-athletes",
            "SAT/ACT preparation, college counseling, and scholarship readiness",
            "Structured study halls integrated with athletic training schedules",
            "Academic partnerships supporting dual-credit and postgraduate coursework",
          ].map((item) => (
            <ListItem key={item} sx={{ display: "list-item", listStyleType: "disc", ml: 3, px: 0 }}>
              {item}
            </ListItem>
          ))}
        </List>
      </Box>

      <Box id="academic-recovery" sx={{ mb: 4 }}>
        <Typography variant="h2" sx={{ mb: 1.5 }}>
          Academic Pathways & Academic Recovery
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          We recognize that students arrive at Apex from diverse academic backgrounds—including domestic transfers and international students. Our academic pathways are built to help every student succeed:
        </Typography>
        <List>
          {[
            "High School College Preparatory Track (Grades 9–12)",
            "Postgraduate Academic Readiness & College Transition Track",
            "Academic Recovery & Credit Strengthening with individualized faculty accountability",
            "International Student English & Academic Support",
          ].map((item) => (
            <ListItem key={item} sx={{ display: "list-item", listStyleType: "disc", ml: 3, px: 0 }}>
              {item}
            </ListItem>
          ))}
        </List>
      </Box>

      <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap", rowGap: 1.5 }}>
        <Button component={NextLink} href="/get-started" variant="contained" color="primary">
          Apply Now
        </Button>
        <Button variant="outlined" onClick={openInquiry}>
          Request Academic Info
        </Button>
      </Stack>
    </PageShell>
  );
}
