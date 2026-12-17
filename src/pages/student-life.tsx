import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import NextLink from "next/link";
import PageShell from "@/components/layout/PageShell";
import Attractions from "@/components/sections/Attractions";
import { useInquiry } from "@/components/common/InquiryDialog";

export default function StudentLifePage() {
  const { openInquiry } = useInquiry();

  return (
    <PageShell
      title="Student Life - Apex Preparatory Academy of Minnesota"
      description="Residential housing, 19 W Exchange St, St Paul, MN 55101 campus life, spiritual development, and international student support at Apex Preparatory Academy of Minnesota."
      showWhatSetsApart={false}
      showTestimonials={false}
      below={<Attractions />}
    >
      <Typography variant="overline" sx={{ display: "block", mb: 1, color: "text.secondary" }}>
        19 W Exchange St, St Paul, MN 55101
      </Typography>
      <Typography variant="h1" sx={{ mb: 2 }}>
        Student Life at Apex
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Life at Apex Preparatory Academy of Minnesota is shaped by structure, responsibility, spiritual growth, and meaningful community. Located at 19 W Exchange St, our campus brings together domestic and international students in a supportive, culturally diverse environment.
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Students live within a consistent daily rhythm that balances academic excellence, athletic training, spiritual development, and personal accountability.
      </Typography>

      <Typography variant="h2" sx={{ mb: 1 }}>
        Residential Housing & Boarding Life
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Apex offers a structured residential living program for domestic and international students. Residential life extends the same expectations of discipline, respect, and personal ownership from the classroom and court into daily living.
      </Typography>
      <List sx={{ mb: 3 }}>
        {[
          "Safe, supervised residential housing with on-site staff and mentorship",
          "Consistent daily routines supporting study hall, rest, and training",
          "Shared community spaces, dining access, and recreation",
          "Guidance in time management, independent living, and personal responsibility",
        ].map((item) => (
          <ListItem key={item} sx={{ display: "list-item", listStyleType: "disc", ml: 3, px: 0 }}>
            {item}
          </ListItem>
        ))}
      </List>

      <Typography variant="h2" sx={{ mb: 1 }}>
        Spiritual Development & Leadership
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        As a faith-based college preparatory institution, spiritual formation is woven throughout campus life. Through chapel, small-group mentorship, community service, and daily accountability, students are encouraged to grow in character, humility, and purpose.
      </Typography>

      <Typography variant="h2" sx={{ mb: 1 }}>
        International Student Support
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        International students are welcomed into a close-knit community with dedicated academic advising, cultural integration support, and F-1 visa guidance through our authorized educational partner.
      </Typography>

      <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap", rowGap: 1.5 }}>
        <Button component={NextLink} href="/get-started" variant="contained" color="primary">
          Apply Now
        </Button>
        <Button component={NextLink} href="/international-students" variant="outlined">
          International Students
        </Button>
        <Button variant="text" onClick={openInquiry}>
          Schedule a Campus Tour
        </Button>
      </Stack>
    </PageShell>
  );
}
