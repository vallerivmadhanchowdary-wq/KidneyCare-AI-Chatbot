import { useState, useEffect } from "react";
import {
  Sun,
  Moon,
  PanelLeft,
  Globe,
  HeartPulse
} from "lucide-react";

import translations from "../utils/translations";
import { checkBackend } from "../services/api";

function Header({
  darkMode,
  setDarkMode,
  language,
  setLanguage,
  sidebarOpen,
  setSidebarOpen
}) {
  const [online, setOnline] = useState(null);

  useEffect(() => {
    let active = true;

    async function checkConnection() {
      const status = await checkBackend();

      if (active) {
        setOnline(status);
      }
    }

    checkConnection();

    const interval = setInterval(checkConnection, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <style>{`
        .ckd-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 18px 30px;
          background: #ffffff;
          border-bottom: 1px solid #e2ebe6;
          transition: 0.3s;
        }

        .ckd-header-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ckd-header-left h2 {
          font-size: 21px;
          font-weight: 650;
          color: #145c43;
          margin: 0;
        }

        .ckd-logo {
          color: #08785d;
        }

        .ckd-header-right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          margin-left: auto;
          gap: 20px;
        }

        .ckd-status {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          white-space: nowrap;
          color: #64748b;
        }

        .ckd-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }

        .ckd-online {
          background: #22c55e;
          box-shadow: 0 0 7px #22c55e70;
        }

        .ckd-offline {
          background: #ef4444;
        }

        .ckd-checking {
          background: #eab308;
        }

        .ckd-language {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          border: 1px solid #dce8e2;
          border-radius: 12px;
          background: #ffffff;
          color: #145c43;
          transition: 0.3s;
        }

        .ckd-language:hover {
          border-color: #08785d;
        }

        .ckd-language select {
          border: none;
          background: transparent;
          color: inherit;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
        }

        .ckd-header-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          padding: 0;
          border-radius: 12px;
          border: none;
          background: transparent;
          color: #475569;
          cursor: pointer;
          transition: 0.3s;
        }

        .ckd-header-btn:hover {
          background: #e8f5ee;
          color: #08785d;
          transform: scale(1.08);
        }

        .dark .ckd-header {
          background: #142529;
          border-color: #2b4146;
        }

        .dark .ckd-header-left h2 {
          color: #6ee7b7;
        }

        .dark .ckd-logo {
          color: #6ee7b7;
        }

        .dark .ckd-status {
          color: #cbd5e1;
        }

        .dark .ckd-language {
          background: #1c3035;
          color: #e2e8f0;
          border-color: #345057;
        }

        .dark .ckd-language select,
        .dark .ckd-language option {
          background: #1c3035;
          color: #ffffff;
        }

        .dark .ckd-header-btn {
          color: #facc15;
        }

        .dark .ckd-header-btn:hover {
          background: #25423f;
        }

        @media (max-width: 768px) {
          .ckd-header {
            padding: 12px 15px;
            flex-wrap: wrap;
            gap: 12px;
          }

          .ckd-header-left {
            gap: 8px;
          }

          .ckd-header-left h2 {
            font-size: 17px;
          }

          .ckd-header-right {
            gap: 10px;
            flex-wrap: wrap;
          }

          .ckd-language {
            padding: 8px 10px;
          }

          .ckd-status {
            font-size: 11px;
          }

          .ckd-header-btn {
            width: 35px;
            height: 35px;
          }
        }
      `}</style>

      <header className="ckd-header">

        <div className="ckd-header-left">

          {!sidebarOpen && (
            <button
              className="ckd-header-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <PanelLeft size={23} />
            </button>
          )}

          <HeartPulse
            size={30}
            className="ckd-logo"
          />

          <h2>KidneyCare AI</h2>

        </div>

        <div className="ckd-header-right">

          <div className="ckd-status" role="status">

            <span
              className={
                online === null
                  ? "ckd-dot ckd-checking"
                  : online
                  ? "ckd-dot ckd-online"
                  : "ckd-dot ckd-offline"
              }
            />

            {online === null
              ? "Checking..."
              : online
              ? "Backend connected"
              : "Backend offline"}

          </div>

          <div className="ckd-language">

            <Globe size={18} />

            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              aria-label="Select language"
            >
              {Object.entries(translations).map(
                ([key, value]) => (
                  <option key={key} value={key}>
                    {value.name}
                  </option>
                )
              )}
            </select>

          </div>

          <button
            className="ckd-header-btn"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            title={darkMode ? "Light Mode" : "Dark Mode"}
          >
            {darkMode ? (
              <Sun size={23} />
            ) : (
              <Moon size={23} />
            )}
          </button>

        </div>

      </header>
    </>
  );
}

export default Header;