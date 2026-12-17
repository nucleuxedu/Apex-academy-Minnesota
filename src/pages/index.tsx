import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Head from "next/head";
import NextLink from "next/link";
import PageFade from "@/components/layout/PageFade";
import Section from "@/components/common/Section";
import SectionHeading from "@/components/common/SectionHeading";
import SiteLink from "@/components/common/SiteLink";
import WhatSetsApart from "@/components/sections/WhatSetsApart";
import Testimonials from "@/components/sections/Testimonials";
import Pillars from "@/components/sections/Pillars";
import { pathways, site } from "@/data/site";
import { useInquiry } from "@/components/common/InquiryDialog";
import { colors } from "@/theme/theme";

export default function HomePage() {
  const { openInquiry } = useInquiry();

  return (
    <PageFade>
      <Head>
        <title>Apex Preparatory Academy of Minnesota | Faith. Education. Athletics. Purpose.</title>
        <meta name="description" content={site.description} />
      </Head>

      <Box
        sx={{
          position: "relative",
          minHeight: { xs: "78vh", md: "86vh" },
          display: "flex",
          alignItems: "flex-end",
          color: "white",
          overflow: "hidden",
          bgcolor: colors.ink,
        }}
      >
        <Box
          component="video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: { xs: "block", md: "none" },
          }}
        >
          <source src={site.homepageVideoMobile} type="video/mp4" />
        </Box>
        <Box
          component="video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: { xs: "none", md: "block" },
          }}
        >
          <source src={site.homepageVideoDesktop} type="video/mp4" />
        </Box>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(7,17,31,0.55) 45%, rgba(0,0,0,0.92) 100%)",
          }}
        />
        <Container maxWidth="xl" sx={{ position: "relative", pb: { xs: 7, md: 10 }, pt: 8 }}>
          <Box sx={{ maxWidth: 820 }}>
            <Typography variant="overline" sx={{ display: "block", mb: 2, color: "secondary.main" }}>
              Faith. Education. Athletics. Purpose.
            </Typography>
            <Box sx={{ width: 72, height: 2, bgcolor: "secondary.main", mb: 2.5 }} />
            <Typography
              variant="h1"
              sx={{
                color: "#e8f4fc",
                mb: 2.5,
                fontSize: { xs: "2.25rem", md: "3.85rem" },
                fontWeight: 500,
                letterSpacing: "0.04em",
              }}
            >
              Preparing Students for Life Beyond the Game.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(244,245,247,0.88)",
                fontSize: { xs: "1.05rem", md: "1.25rem" },
                maxWidth: 680,
                mb: 4,
              }}
            >
              Developing tomorrow’s leaders through academic excellence, elite athletic training, character development, and spiritual growth.
            </Typography>
            <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap", rowGap: 1.5 }}>
              <Button component={NextLink} href="/get-started" variant="contained" color="secondary" size="large">
                Apply Now
              </Button>
              <Button
                component={NextLink}
                href="/about"
                variant="outlined"
                size="large"
                sx={{ color: "#e8f4fc", borderColor: "secondary.main", "&:hover": { borderColor: "#ffffff", bgcolor: "rgba(0,184,248,0.14)" } }}
              >
                Explore Apex
              </Button>
              <Button
                variant="text"
                size="large"
                onClick={openInquiry}
                sx={{ color: "secondary.main" }}
              >
                Request Information
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Box sx={{ bgcolor: colors.ink, color: "#e8f4fc", py: { xs: 5, md: 7 }, borderTop: "1px solid", borderColor: "secondary.main" }}>
        <Container maxWidth="xl">
          <Grid container spacing={4} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, md: 9 }}>
              <Typography variant="overline" sx={{ display: "block", mb: 1.25, color: "secondary.main" }}>
                Apex Preparatory Academy of Minnesota · 19 W Exchange St. Paul
              </Typography>
              <Typography variant="h2" sx={{ color: "#e8f4fc", fontSize: { xs: "1.35rem", md: "1.75rem" }, fontWeight: 400, mb: 2 }}>
                Apex Preparatory Academy of Minnesota is a faith-based college preparatory institution committed to developing the whole student through academic excellence, elite athletic development, spiritual formation, and leadership.
              </Typography>
              <Typography variant="body1" sx={{ color: "rgba(232,244,252,0.82)", mb: 1.5 }}>
                Located in 19 W Exchange St. Paul, Minnesota, Apex provides domestic and international students with opportunities to pursue their academic and athletic goals in a structured, supportive, and culturally diverse environment.
              </Typography>
              <Typography variant="body1" sx={{ color: "rgba(232,244,252,0.82)" }}>
                Our mission extends beyond preparing students for college and competitive athletics. We prepare young people to become responsible leaders, lifelong learners, and individuals of purpose who positively impact their communities and the world.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Stack spacing={1.5}>
                <Button component={NextLink} href="/get-started" variant="contained" color="secondary" fullWidth>
                  Apply Now
                </Button>
                <Button
                  variant="outlined"
                  onClick={openInquiry}
                  fullWidth
                  sx={{ color: "secondary.main", borderColor: "secondary.main" }}
                >
                  Request Information
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Section sx={{ bgcolor: "background.default" }}>
        <SectionHeading kicker="Pathways">Find Your Path at Apex</SectionHeading>
        <Grid container spacing={3}>
          {pathways.map((item, index) => (
            <Grid key={item.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <CardContent sx={{ p: 3.5, flex: 1, display: "flex", flexDirection: "column" }}>
                  <Typography variant="overline" sx={{ display: "block", mb: 1, color: "text.secondary" }}>
                    0{index + 1} · {item.kicker}
                  </Typography>
                  <Typography variant="h3" sx={{ mb: 1.5, color: "primary.main" }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 2.5, flex: 1 }}>
                    {item.body}
                  </Typography>
                  <Box>
                    <SiteLink href={item.href}>Explore {item.title} →</SiteLink>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Section>

      <Pillars />
      <WhatSetsApart />
      <Testimonials />

      <Box
        sx={{
          bgcolor: colors.ink,
          color: "#e8f4fc",
          py: { xs: 6, md: 8 },
          borderTop: "1px solid",
          borderColor: "rgba(0,184,248,0.28)",
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="overline" sx={{ display: "block", mb: 1.5, color: "secondary.main" }}>
            19 W Exchange St. Paul, Minnesota
          </Typography>
          <Box sx={{ width: 56, height: 2, bgcolor: "secondary.main", mx: "auto", mb: 2.5 }} />
          <Typography variant="h2" sx={{ color: "#e8f4fc", mb: 1.5 }}>
            More Than an Athlete. More Than a Student.
          </Typography>
          <Typography variant="h3" sx={{ color: "secondary.main", fontWeight: 400, mb: 3 }}>
            A Leader in the Making.
          </Typography>
          <Stack
            direction="row"
            spacing={2.5}
            sx={{ justifyContent: "center", flexWrap: "wrap", rowGap: 1 }}
          >
            <SiteLink href="/get-started" sx={{ color: "#e8f4fc" }}>
              Admissions
            </SiteLink>
            <Typography component="span" sx={{ color: "secondary.main" }}>
              |
            </Typography>
            <SiteLink href="/athletics" sx={{ color: "#e8f4fc" }}>
              Athletics
            </SiteLink>
            <Typography component="span" sx={{ color: "secondary.main" }}>
              |
            </Typography>
            <SiteLink href="/academics" sx={{ color: "#e8f4fc" }}>
              Academics
            </SiteLink>
            <Typography component="span" sx={{ color: "secondary.main" }}>
              |
            </Typography>
            <SiteLink href="/donate" sx={{ color: "#e8f4fc" }}>
              Giving
            </SiteLink>
          </Stack>
        </Container>
      </Box>
    </PageFade>
  );
}
