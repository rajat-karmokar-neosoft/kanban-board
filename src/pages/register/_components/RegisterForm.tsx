import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Avatar,
  Stack,
} from "@mui/material";

interface RegisterData {
  name: string;
  username: string;
  email: string;
  contact?: string;
  password: string;
  profileImage?: File | null;
}

export default function Register() {
  const [formData, setFormData] = useState<RegisterData>({
    name: "",
    username: "",
    email: "",
    contact: "",
    password: "",
    profileImage: null,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, files } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    // Later: send formData to backend API
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 5,
        p: 3,
        border: "1px solid #ddd",
        borderRadius: 2,
        boxShadow: 1,
      }}
    >
      <Typography variant="h5" textAlign="center" mb={2}>
        Sign Up
      </Typography>

      <Stack spacing={2}>
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          fullWidth
        />
        <TextField
          label="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
          fullWidth
        />
        <TextField
          type="email"
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          fullWidth
        />
        <TextField
          label="Contact Number"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          type="password"
          label="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          fullWidth
        />

        <Button variant="outlined" component="label">
          Upload Profile Image
          <input
            type="file"
            name="profileImage"
            hidden
            accept="image/*"
            onChange={handleChange}
          />
        </Button>

        {formData.profileImage && (
          <Avatar
            src={URL.createObjectURL(formData.profileImage)}
            sx={{ width: 80, height: 80, mx: "auto", mt: 1 }}
          />
        )}

        <Button variant="contained" type="submit" fullWidth>
          Sign Up
        </Button>
      </Stack>
    </Box>
  );
}
