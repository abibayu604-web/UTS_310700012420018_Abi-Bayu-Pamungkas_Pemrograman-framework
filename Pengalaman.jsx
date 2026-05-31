import {
  Container,
  Card,
  CardContent,
  Typography,
  List,
  ListItem
} from "@mui/material";

function Pengalaman() {
  return (
    <Container sx={{ mt: 5 }}>
      <Card>
        <CardContent>

          <Typography variant="h4">
            Pengalaman
          </Typography>

          <List>
            <ListItem>
              Ketua PPS Desa Sasak Panjang 2024
            </ListItem>

            <ListItem>
              Membuat Website HTML dan CSS
            </ListItem>

            <ListItem>
              Membuat Aplikasi React Dasar
            </ListItem>

            <ListItem>
              Magang Bidang Teknologi Informasi
            </ListItem>
          </List>

        </CardContent>
      </Card>
    </Container>
  );
}

export default Pengalaman;