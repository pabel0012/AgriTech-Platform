import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import { ChatProvider } from "./context/ChatContext";
import { JobApplicationsProvider } from "./context/JobApplicationsContext";
import { LanguageProvider } from "./context/LanguageContext";

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<BrowserRouter>
			<LanguageProvider>
				<JobApplicationsProvider>
					<AuthProvider>
						<ChatProvider>
							<App />
						</ChatProvider>
					</AuthProvider>
				</JobApplicationsProvider>
			</LanguageProvider>
		</BrowserRouter>
	</React.StrictMode>
);
