import { useState } from "react";
import { Dialog, IconButton, Tooltip } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

const CV_URL = "/cv.pdf";
const CV_FILENAME = "Apurbo_Banik_Turjo_CV.pdf";

// A link that opens the CV in a modal using the browser's built-in PDF viewer.
// Ctrl/Cmd/middle-click still opens the PDF directly.
const CvLink = ({ children, className }) => {
	const [open, setOpen] = useState(false);

	const handleClick = (e) => {
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
		e.preventDefault();
		setOpen(true);
	};

	return (
		<>
			<a href={CV_URL} onClick={handleClick} className={className}>
				{children}
			</a>
			<Dialog
				open={open}
				onClose={() => setOpen(false)}
				maxWidth={false}
				aria-labelledby="cv-modal-title"
				slotProps={{ paper: { className: "cv-modal" } }}
			>
				<div className="cv-modal-bar">
					<span id="cv-modal-title" className="cv-modal-title">Curriculum Vitae</span>
					<div className="cv-modal-actions">
						<a className="cv-modal-download" href={CV_URL} download={CV_FILENAME}>
							<DownloadIcon sx={{ fontSize: 18 }} />
							<span>Download</span>
						</a>
						<Tooltip title="Open in new tab">
							<IconButton size="small" component="a" href={CV_URL} target="_blank" rel="noopener noreferrer" aria-label="Open CV in new tab">
								<OpenInNewIcon fontSize="small" />
							</IconButton>
						</Tooltip>
						<Tooltip title="Close">
							<IconButton size="small" onClick={() => setOpen(false)} aria-label="Close">
								<CloseIcon fontSize="small" />
							</IconButton>
						</Tooltip>
					</div>
				</div>
				<object className="cv-modal-viewer" data={`${CV_URL}#navpanes=0&view=FitH`} type="application/pdf" aria-label="CV preview">
					<div className="cv-modal-fallback">
						<p>This browser can't show the PDF here.</p>
						<p>
							<a href={CV_URL} target="_blank" rel="noopener noreferrer">Open the CV</a>
							{" or "}
							<a href={CV_URL} download={CV_FILENAME}>download it</a>.
						</p>
					</div>
				</object>
			</Dialog>
		</>
	);
};

export default CvLink;
