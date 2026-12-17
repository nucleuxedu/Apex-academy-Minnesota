import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import NextLink from "next/link";
import PageShell from "@/components/layout/PageShell";
import LinkCard from "@/components/sections/LinkCard";
import { aboutLinks } from "@/data/site";
import { useInquiry } from "@/components/common/InquiryDialog";

export default function AboutPage() {
  const { openInquiry } = useInquiry();

  return (
    <PageShell
      title="About Apex - Apex Preparatory Academy of Minnesota"
      description="Apex Preparatory Academy of Minnesota is a faith-based college preparatory institution in 19 W Exchange St. Paul, Minnesota."
      showWhatSetsApart={false}
      sidebar={
        <>
          <LinkCard title="About Apex" links={aboutLinks} />
          <Box
            sx={{
              p: 3,
              mb: 3,
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              borderLeft: "3px solid",
              borderLeftColor: "secondary.main",
            }}
          >
            <Typography variant="overline" sx={{ display: "block", mb: 1, color: "text.secondary" }}>
              Who We Serve
            </Typography>
            <Typography variant="body1" sx={{ mb: 1.25 }}>
              <strong>For students:</strong> We equip students to lead with clarity and virtue, pursue college readiness, and compete with discipline.
            </Typography>
            <Typography variant="body1" sx={{ mb: 1.25 }}>
              <strong>For families:</strong> We partner with parents in guiding both domestic and international students in a structured, supportive community.
            </Typography>
            <Typography variant="body1" sx={{ mb: 1.25 }}>
              <strong>For our community:</strong> Located in 19 W Exchange St. Paul, we model excellence, integrity, and service to others.
            </Typography>
            <Typography variant="body1">
              <strong>For educators & coaches:</strong> We affirm faculty and coaches in their calling to mentor student-athletes in mind, body, and spirit.
            </Typography>
          </Box>
        </>
      }
    >
      <Typography variant="overline" sx={{ display: "block", mb: 1, color: "text.secondary" }}>
        19 W Exchange St. Paul, Minnesota
      </Typography>
      <Typography variant="h1" sx={{ mb: 2 }}>
        About Apex Preparatory Academy of Minnesota
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Apex Preparatory Academy of Minnesota is a faith-based college preparatory institution committed to developing the whole student through academic excellence, elite athletic development, spiritual formation, and leadership.
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Located in 19 W Exchange St. Paul, Minnesota, Apex provides domestic and international students with opportunities to pursue their academic and athletic goals in a structured, supportive, and culturally diverse environment.
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Our mission extends beyond preparing students for college and competitive athletics. We prepare young people to become responsible leaders, lifelong learners, and individuals of purpose who positively impact their communities and the world.
      </Typography>

      <Typography variant="h2" sx={{ mb: 1.5 }}>
        Vision & Leadership
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Apex positions students for life beyond the game. Whether a student is preparing for collegiate athletics through our National High School, Regional High School, or Postgraduate basketball programs, or pursuing rigorous college preparatory coursework and academic recovery, every pathway is built around clear expectations, personal accountability, and spiritual growth.
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Our leadership, faculty, and coaching staff work closely with families, college coaches, and educational partners to ensure every student is known, mentored, and prepared for their next chapter.
      </Typography>

      <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap", rowGap: 1.5 }}>
        <Button component={NextLink} href="/get-started" variant="contained" color="primary">
          Apply Now
        </Button>
        <Button variant="outlined" onClick={openInquiry}>
          Request Information
        </Button>
      </Stack>
    </PageShell>
  );
}
