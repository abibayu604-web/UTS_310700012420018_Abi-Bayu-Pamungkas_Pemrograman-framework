import { useState, useEffect } from "react";

import {
  Container,
  Card,
  CardContent,
  Typography,
  Avatar,
  Box
} from "@mui/material";

function Home() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    fetch("https://api.quotable.io/random")
      .then((res) => res.json())
      .then((data) => setQuote(data.content))
      .catch(() =>
        setQuote("Terus belajar dan berkembang.")
      );
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: "url('/latar.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: 5
      }}
    >
      <Container maxWidth="md">

        <Card
          sx={{
            backgroundColor: "rgba(0,0,0,0.8)",
            color: "white",
            borderRadius: 3
          }}
        >
          <CardContent>

            <Avatar
              src="/profil.png"
              sx={{
                width: 180,
                height: 180,
                margin: "auto",
                border: "5px solid gold"
              }}
            />

            <Typography
              variant="h4"
              align="center"
              mt={2}
            >
              Abi Bayu Pamungkas
            </Typography>

            <Typography align="center">
              Kabupaten Bogor
            </Typography>

            <Typography mt={3}>
              Saya pernah menjadi Ketua PPS
              Desa Sasak Panjang Tahun 2024.
              Saya memiliki minat dalam
              pengembangan website menggunakan
              HTML, CSS, JavaScript dan React.
            </Typography>

            <Typography mt={2}>
              Email :
              abibayu604@gmail.com
            </Typography>

            <Typography>
              No HP :
              0896-1567-5726
            </Typography>

            <Typography
              mt={3}
              color="warning.main"
              fontStyle="italic"
            >
              "{quote}"
            </Typography>

          </CardContent>
        </Card>

      </Container>
    </Box>
  );
}

export default Home;