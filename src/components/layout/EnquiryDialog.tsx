"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import {
  Box,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";

export type EnquiryChannel = "whatsapp" | "email";

export interface EnquiryDialogProps {
  open: boolean;
  onClose: () => void;

  title: string;
  subtitle?: string;

  header?: ReactNode;

  defaultSubject: string;
  defaultMessage: string;

  enquiryLabel: string;

  whatsappNumber: string;
  email: string;

  recipientName?: string;

  defaultChannel?: EnquiryChannel;
}

const textFieldSx = {
  "& .MuiOutlinedInput-root": {
    color: "var(--fg)",
    bgcolor: "var(--surface)",
    "& fieldset": { borderColor: "var(--line)" },
    "&:hover fieldset": { borderColor: "var(--fg)" },
    "&.Mui-focused fieldset": { borderColor: "var(--fg)" },
  },
  "& .MuiInputLabel-root": { color: "var(--muted)" },
  "& .MuiInputLabel-root.Mui-focused": { color: "var(--fg)" },
  "& .MuiOutlinedInput-input::placeholder": {
    color: "var(--muted)",
    opacity: 1,
  },
};

export default function EnquiryDialog({
  open,
  onClose,
  title,
  subtitle = "Tell me about your project. Let's make it happen.",
  header,
  defaultSubject,
  defaultMessage,
  enquiryLabel,
  whatsappNumber,
  email,
  recipientName = "there",
  defaultChannel = "whatsapp",
}: EnquiryDialogProps) {
  const [channel, setChannel] = useState<EnquiryChannel>(defaultChannel);
  const [subject, setSubject] = useState(defaultSubject);
  const [description, setDescription] = useState(defaultMessage);

  // Re-prefill every time the dialog opens (or the target item changes)
  useEffect(() => {
    if (open) {
      setSubject(defaultSubject);
      setDescription(defaultMessage);
      setChannel(defaultChannel);
    }
  }, [open, defaultSubject, defaultMessage, defaultChannel]);

  const canSend = subject.trim() !== "" && description.trim() !== "";

  const handleSend = () => {
    if (!canSend) return;

    if (channel === "whatsapp") {
      const message = [
        `Hi ${recipientName}!`,
        ``,
        `*${enquiryLabel}*`,
        ``,
        `*Subject:* ${subject.trim()}`,
        ``,
        `*Project Description:*`,
        description.trim(),
        ``,
        `Looking forward to discussing this project with you!`,
      ].join("\n");

      window.open(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else {
      const body = [
        `Hi ${recipientName},`,
        ``,
        description.trim(),
        ``,
        `Enquiry type: ${enquiryLabel}`,
        ``,
        `Looking forward to discussing this project with you!`,
      ].join("\n");

      window.location.href = `mailto:${email}?subject=[NAVEEN-PORTFOLIO] : ${encodeURIComponent(
        subject.trim(),
      )}&body=${encodeURIComponent(body)}`;
    }

    onClose();
  };

  const isWhatsApp = channel === "whatsapp";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      scroll="paper"
      slotProps={{
        paper: {
          sx: {
            bgcolor: "var(--surface)",
            color: "var(--fg)",
            border: "1px solid var(--line)",
            borderRadius: 4,
            backgroundImage: "none",
            boxShadow: "var(--card-shadow)",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pb: 1,
        }}
      >
        <Box>
          <Typography
            sx={{ fontWeight: 700, fontSize: 20, color: "var(--fg)" }}
          >
            {title}
          </Typography>
          <Typography sx={{ mt: 0.5, fontSize: 12, color: "var(--muted)" }}>
            {subtitle}
          </Typography>
        </Box>

        <IconButton
          onClick={onClose}
          sx={{ color: "var(--fg)" }}
          aria-label="Close enquiry"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {header && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 1.5,
              mb: 2,
              borderRadius: 2,
              bgcolor: "var(--surface-2)",
              border: "1px solid var(--line)",
            }}
          >
            {header}
          </Box>
        )}

        {/* CHANNEL TOGGLE */}
        <ToggleButtonGroup
          exclusive
          fullWidth
          size="small"
          value={channel}
          onChange={(_, value: EnquiryChannel | null) => {
            if (value) setChannel(value);
          }}
          aria-label="Send enquiry via"
          sx={{
            mb: 1,
            "& .MuiToggleButton-root": {
              color: "var(--muted)",
              borderColor: "var(--line)",
              bgcolor: "var(--surface)",
              textTransform: "none",
              fontWeight: 600,
              gap: 1,
              py: 0.9,
            },
            "& .MuiToggleButton-root.Mui-selected": {
              color: "var(--bg)",
              bgcolor: "var(--fg)",
              borderColor: "var(--fg)",
            },
            "& .MuiToggleButton-root.Mui-selected:hover": {
              bgcolor: "var(--fg)",
            },
          }}
        >
          <ToggleButton value="whatsapp">
            <WhatsAppIcon sx={{ fontSize: 18 }} />
            WhatsApp
          </ToggleButton>
          <ToggleButton value="email">
            <EmailIcon sx={{ fontSize: 18 }} />
            Email
          </ToggleButton>
        </ToggleButtonGroup>

        <TextField
          fullWidth
          label="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          margin="normal"
          size="small"
          sx={textFieldSx}
        />

        <TextField
          fullWidth
          multiline
          rows={5}
          label="Project Description"
          placeholder="Tell me what you're looking for..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          margin="normal"
          sx={textFieldSx}
        />

        <Typography sx={{ mt: 1, fontSize: 11, color: "var(--muted)" }}>
          {isWhatsApp
            ? "Your enquiry will be opened directly in WhatsApp. You can review and send the message there."
            : "Your enquiry will open in your email app. You can review and send it from there."}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, pt: 1, gap: 1 }}>
        <Button
          onClick={onClose}
          sx={{ color: "var(--muted)", textTransform: "none" }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          startIcon={isWhatsApp ? <WhatsAppIcon /> : <EmailIcon />}
          onClick={handleSend}
          disabled={!canSend}
          sx={{
            background: "var(--fg)",
            color: "var(--bg)",
            borderRadius: 2,
            px: 2.5,
            textTransform: "none",
            fontWeight: 600,
            boxShadow: "none",
            "&:hover": {
              background: "var(--fg)",
              opacity: 0.85,
              boxShadow: "none",
            },
            "&.Mui-disabled": {
              color: "var(--muted)",
              bgcolor: "var(--surface-2)",
            },
          }}
        >
          {isWhatsApp ? "Send via WhatsApp" : "Send via Email"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
