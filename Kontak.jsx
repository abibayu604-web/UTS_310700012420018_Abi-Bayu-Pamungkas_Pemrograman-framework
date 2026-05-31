import {
  Container,
  Card,
  CardContent,
  Typography
} from "@mui/material";

function Kontak() {
  return (
    <Container sx={{ mt: 5 }}>
      <Card>
        <CardContent>

          <Typography variant="h4">
            Kontak
          </Typography>

          <Typography>
            Nama: Abi Bayu Pamungkas
          </Typography>

          <Typography>
            Email: abibayu604@gmail.com
          </Typography>

          <Typography>
            No HP: 0896-1567-5726
          </Typography>

          <Typography>
            Alamat:
            Komplek Inkopad Blok L3/23,
            Desa Sasak Panjang,
            Tajurhalang, Bogor
          </Typography>

        </CardContent>
      </Card>
    </Container>
  );
}

export default Kontak;