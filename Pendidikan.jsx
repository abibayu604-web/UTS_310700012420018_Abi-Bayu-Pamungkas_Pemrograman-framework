import {
  Container,
  Card,
  CardContent,
  Typography,
  List,
  ListItem
} from "@mui/material";

function Pendidikan() {
  return (
    <Container sx={{ mt: 5 }}>
      <Card>
        <CardContent>

          <Typography variant="h4">
            Pendidikan
          </Typography>

          <List>
            <ListItem>
              SDN Kartika Sejahtera
            </ListItem>

            <ListItem>
              MTs Nurul Ali
            </ListItem>

            <ListItem>
              SMKN 1 Windusari
            </ListItem>
          </List>

        </CardContent>
      </Card>
    </Container>
  );
}

export default Pendidikan;