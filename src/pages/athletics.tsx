import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import NextLink from "next/link";
import PageShell from "@/components/layout/PageShell";
import LinkCard from "@/components/sections/LinkCard";
import { programLinks } from "@/data/site";
import { useInquiry } from "@/components/common/InquiryDialog";

const basketballPrograms = [
  {
    id: "national",
    kicker: "Varsity National",
    title: "National High School Basketball",
    body: "Our flagship high school program competes against top prep and national-caliber opponents across the country. Student-athletes receive daily skill development, film study, strength and conditioning, and direct exposure to collegiate coaches.",
    points: [
      "Nationally competitive schedule and showcase tournaments",
      "Daily on-court skill development, film breakdown, and strength training",
      "Collegiate recruitment support and student-athlete recruitment profiles",
    ],
  },
  {
    id: "regional",
    kicker: "Varsity Regional",
    title: "Regional High School Basketball",
    body: "Designed for developing high school student-athletes who are ready to elevate their game in a disciplined, high-accountability environment while preparing for varsity and national-level competition.",
    points: [
      "Strong competitive regional schedule across Minnesota and the Midwest",
      "Fundamental skill mastery, basketball IQ, and team-first culture",
      "Clear pathway to advance into National High School competition",
    ],
  },
  {
    id: "postgraduate",
    kicker: "Postgrad",
    title: "Postgraduate Basketball Program",
    body: "A focused gap-year program for high school graduates seeking an additional year of physical maturity, elite competition, academic strengthening, and collegiate recruiting exposure.",
    points: [
      "College-pace practices, strength training, and competitive prep schedule",
      "Academic readiness, NCAA eligibility support, and test preparation",
      "Direct mentorship and placement guidance for collegiate basketball",
    ],
  },
];

export default function AthleticsPage() {
  const { openInquiry } = useInquiry();

  return (
    <PageShell
      title="Athletics - Apex Preparatory Academy of Minnesota"
      description="National High School, Regional High School, and Postgraduate basketball programs at Apex Preparatory Academy of Minnesota."
      showWhatSetsApart
      sidebar={<LinkCard title="Program Overview" links={programLinks} />}
    >
      <Typography variant="overline" sx={{ display: "block", mb: 1, color: "text.secondary" }}>
        Elite Athletic Development
      </Typography>
      <Typography variant="h1" sx={{ mb: 2 }}>
        Apex Athletics
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Athletics at Apex Preparatory Academy of Minnesota are built to develop complete student-athletes—combining nationally competitive basketball training with academic accountability, character formation, and spiritual growth.
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        We prepare young people for life beyond the game through discipline, teamwork, perseverance, and leadership on and off the court.
      </Typography>

      {basketballPrograms.map((program) => (
        <Box key={program.id} id={program.id} sx={{ mb: 4, pb: 3, borderBottom: "1px solid", borderColor: "divider" }}>
          <Typography variant="overline" sx={{ display: "block", mb: 0.5, color: "text.secondary" }}>
            {program.kicker}
          </Typography>
          <Typography variant="h2" sx={{ mb: 1.5 }}>
            {program.title}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1.5 }}>
            {program.body}
          </Typography>
          <List>
            {program.points.map((pt) => (
              <ListItem key={pt} sx={{ display: "list-item", listStyleType: "disc", ml: 3, px: 0 }}>
                {pt}
              </ListItem>
            ))}
          </List>
        </Box>
      ))}

      <Typography variant="h2" sx={{ mb: 2 }}>
        Program Highlights
      </Typography>
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {[
          {
            title: "Rosters, Schedules & Results",
            body: "Season rosters, tournament schedules, and game results are published each term for our National, Regional, and Postgraduate teams.",
          },
          {
            title: "College Commitments & Alumni",
            body: "Our staff works directly with college programs at every level to help student-athletes earn collegiate opportunities and thrive after graduation.",
          },
          {
            title: "Student-Athlete Recruitment Profiles",
            body: "Every student-athlete is supported with game film, academic transcripts, and recruiting guidance to connect with college coaches.",
          },
        ].map((card) => (
          <Grid key={card.title} size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Typography variant="h4" sx={{ mb: 1 }}>
                  {card.title}
                </Typography>
                <Typography variant="body2">{card.body}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap", rowGap: 1.5 }}>
        <Button component={NextLink} href="/get-started" variant="contained" color="primary">
          Apply Now
        </Button>
        <Button variant="outlined" onClick={openInquiry}>
          Connect With Coaching Staff
        </Button>
      </Stack>
    </PageShell>
  );
}
