import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  MenuItem,
  FormControl,
  Select,
  InputLabel,
  Card,
  CardContent,
  Button,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { CheckCircle } from "@mui/icons-material";

const CONFIG_URL = import.meta.env.VITE_API_URL;

function Dashboard() {
  const [selectedUser, setSelectedUser] = useState("");
  const [users, setUsers] = useState([]);
  const [due, setDue] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [upiRef, setUpiRef] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  // FETCH USERS
  useEffect(() => {
    fetch(`${CONFIG_URL}/users`)
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log("Users error ❌", err));
  }, []);


  const formattedDate = new Date(due?.paid_date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });


  // ON USER SELECT → fetch dues
  const handleChange = (event) => {
    const user_id = event.target.value;
    setSelectedUser(user_id);

    fetch(`${CONFIG_URL}/dues/${user_id}`)
      .then((res) => res.json())
      .then((data) => setDue(data))
      .catch((err) => console.log("Dues error ❌", err));
  };

  // refresh due after marking as paid
  const refreshDue = () => {
    fetch(`${CONFIG_URL}/dues/${selectedUser}`)
      .then((res) => res.json())
      .then((data) => setDue(data));
  };

  const monthsArray = due?.months
    ? due.months.split(",").map((m) => m.trim())
    : [];

  // open dialog
  const openDialogforUPIRef = () => setOpenDialog(true);

  // submit UPI ref number
  const handlePaymentSubmit = async () => {
    if (!upiRef) return alert("Please enter the UPI Ref No.");

    await fetch(`${CONFIG_URL}/pay`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: selectedUser,
        payment_id: upiRef,
        payment_method: "UPI",
      }),
    });

    setShowSuccess(true);
    refreshDue();

    setTimeout(() => {
      setShowSuccess(false);
      setOpenDialog(false);
      setUpiRef("");
    }, 1500);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3,
        bgcolor: "#121212",
        color: "white",
        p: 3,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mt: 4,
          fontSize: { xs: "1.8rem", sm: "2.2rem" },
          textAlign: "center",
        }}
      >
        Spotify Pay Tracker Dashboard
      </Typography>

      {/* SELECT MEMBER */}
      <FormControl
        fullWidth
        sx={{
          maxWidth: 300,
          backgroundColor: "white",
          borderRadius: 2,
        }}
      >
        <Select
          value={selectedUser}
          onChange={handleChange}
          displayEmpty
          renderValue={(selected) => {
            if (selected === "") {
              return <span style={{ color: "#888" }}>Select Member</span>;
            }
            const user = users.find((u) => u.id === selected);
            return user?.name || "";
          }}
          sx={{
            borderRadius: 2,
          }}
        >
          {users.length > 0 ? (
            users.map((user) => (
              <MenuItem key={user.id} value={user.id}>
                {user.name}
              </MenuItem>
            ))
          ) : (
            <MenuItem disabled>Loading...</MenuItem>
          )}
        </Select>
      </FormControl>




      {/* DUES CARD */}
      {due && (
        <Card
          sx={{
            width: "100%",
            maxWidth: 400,
            borderRadius: 3,
            boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
            background: "#181818",
            color: "white",
            textAlign: "center",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                fontSize: { xs: "1.3rem", sm: "1.6rem" },
                mb: 1,
                color: "white",
              }}
            >
              {due.user_name}
            </Typography>

            {/* UNPAID */}
            {due.status === "UNPAID" ? (
              <>
                <Typography sx={{ mt: 1, mb: 2, color: "white" }}>
                  Total to Pay: ₹{due.total_due}
                </Typography>

                <Typography sx={{ mb: 1, color: "white" }}>
                  Unpaid Months:
                </Typography>

                <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
                  {monthsArray.map((month) => (
                    <Chip
                      key={month}
                      label={month}
                      sx={{
                        backgroundColor: "#1db954",
                        color: "white",
                        fontWeight: 500,
                      }}
                    />
                  ))}
                </Stack>
              </>
            ) : (
              <>
                <CheckCircle sx={{ fontSize: 60, color: "green", mt: 1 }} />
                <Typography sx={{ mt: 2, color: "white" }}>
                  All the payments are up to date for
                </Typography>
                <Stack direction="row" spacing={1} margin={1} justifyContent="center" flexWrap="wrap">
                  {monthsArray.map((month) => (
                    <Chip
                      key={month}
                      label={month}
                      sx={{
                        backgroundColor: "#1db954",
                        color: "white",
                        fontWeight: 500,

                      }}
                    />
                  ))}
                </Stack>
                <Typography sx={{ mt: 1, fontSize: 14, color: "white" }}>
                  You last paid on {formattedDate} <br />
                  Transaction ID: <strong>{due.payment_id}</strong>
                </Typography>
              </>
            )}

            {/* MARK AS PAID */}
            <Button
              variant="contained"
              disabled={due.status === "PAID"}
              onClick={openDialogforUPIRef}
              sx={{
                mt: 4,
                width: "100%",
                backgroundColor: "#1db954",
                fontWeight: 600,
                py: 1.2,
                "&:hover": { backgroundColor: "#18a34b" },
                "&.Mui-disabled": {
                  backgroundColor: "#1db954 !important",
                  color: "white !important",
                  opacity: 0.3,
                },
              }}
            >
              Mark as Paid
            </Button>
          </CardContent>
        </Card>
      )}

      {/* MARK AS PAID DIALOG */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        {!showSuccess ? (
          <>
            <DialogTitle>Enter UPI Reference Number</DialogTitle>
            <DialogContent>
              <TextField
                label="UPI Ref No."
                fullWidth
                autoFocus
                value={upiRef}
                onChange={(e) => setUpiRef(e.target.value)}
                sx={{ mt: 1 }}
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button
                variant="contained"
                sx={{ backgroundColor: "#1db954" }}
                onClick={handlePaymentSubmit}
              >
                Submit
              </Button>
            </DialogActions>
          </>
        ) : (
          <DialogContent sx={{ textAlign: "center", py: 4 }}>
            <CheckCircle sx={{ fontSize: 80, color: "green" }} />
            <Typography variant="h6" mt={2}>
              Payment Marked Successfully!
            </Typography>
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}

export default Dashboard;
