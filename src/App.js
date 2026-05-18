import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  MenuItem,
  Select,
  Box,
  Pagination,
} from "@mui/material";

import { fetchNotifications } from "./services/api";
import logger from "./middleware/logger";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadNotifications();
  }, [type, page]);

  const loadNotifications = async () => {
    try {
      logger("Fetching notifications");

      const data = await fetchNotifications(page, 10, type);

      const priority = {
        Placement: 3,
        Result: 2,
        Event: 1,
      };

      const sorted = data.notifications.sort((a, b) => {
        if (priority[b.Type] !== priority[a.Type]) {
          return priority[b.Type] - priority[a.Type];
        }

        return new Date(b.Timestamp) - new Date(a.Timestamp);
      });

      setNotifications(sorted);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Campus Notifications
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Select
          value={type}
          onChange={(e) => setType(e.target.value)}
          displayEmpty
          fullWidth
        >
          <MenuItem value="">All Notifications</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </Box>

      {notifications.map((item) => (
        <Card key={item.ID} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{item.Type}</Typography>

            <Typography>{item.Message}</Typography>

            <Typography variant="body2" color="text.secondary">
              {item.Timestamp}
            </Typography>
          </CardContent>
        </Card>
      ))}

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Pagination
          count={10}
          page={page}
          onChange={(e, value) => setPage(value)}
        />
      </Box>
    </Container>
  );
}

export default App;