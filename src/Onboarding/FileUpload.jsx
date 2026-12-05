import React, { useState, useRef } from 'react'
import './FileUpload.css'
import { Link } from 'react-router-dom'
import axios from 'axios'
import ENV from '../config'

// ─── Mobile detection ──────────────────────────────────────────────────────────
const isMobileDevice = () =>
  typeof navigator !== 'undefined' &&
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

// ─── Broker deep links ─────────────────────────────────────────────────────────
// Zerodha Console is web-only: the same link works on desktop and mobile browsers.
// Groww: send mobile users into the app (their own official app-open link),
//        desktop users to the website. No confirmed direct "Reports" URL for
//        either, so this is best-effort, not a pre-filled deep link.
// AngelOne: no public app deep-link scheme exists, so always route to the
//           website report page, reliable on both desktop and mobile browsers.
const BROKER_LINKS = {
  zerodha: () => 'https://console.zerodha.com/reports/tradebook',
  groww: (mobile) => (mobile ? 'https://app.groww.in/v3cO/4a6424fe' : 'https://groww.in'),
  angleone: () => 'https://www.angelone.in/trade/reports/trades-charges',
  angelone: () => 'https://www.angelone.in/trade/reports/trades-charges',
}

// ─── Broker config ─────────────────────────────────────────────────────────────
const ANGELONE = {
  name: 'AngelOne',
  accentColor: '#F6892A',
  logo: 'A',
  reportName: 'Trade History',
  tabs: [
    {
      id: 'website',
      label: 'Website',
      steps: [
        { num: 1, text: 'Log in to your **AngelOne account** on the website' },
        { num: 2, text: 'Go to the **Account** section' },
        { num: 3, text: 'Click on **Trades and Charges**' },
        { num: 4, text: 'Click **Download Trade History** to save the file' },
      ],
    },
    {
      id: 'app',
      label: 'App',
      steps: [
        { num: 1, text: 'Open the AngelOne app and go to the **Account** section' },
        { num: 2, text: 'Go to **Trades and Charges**' },
        { num: 3, text: 'Tap the **Download** icon at the **top-right corner**' },
        { num: 4, text: 'Select **Download Trades & Charges**' },
        { num: 5, text: 'Choose the **year** you want, then tap **Download**' },
      ],
    },
  ],
}

const BROKER_INSTRUCTIONS = {
  groww: {
    name: 'Groww',
    accentColor: '#00D09C',
    logo: 'G',
    reportName: 'Stocks P&L',
    tabs: null,
    steps: [
      { num: 1, text: 'Open Groww and tap your **Profile** icon (top-right corner)' },
      { num: 2, text: 'Inside Profile, tap **Reports** from the menu' },
      { num: 3, text: 'Go to **Profit & Loss** → select **Stocks P&L**' },
      { num: 4, text: 'Choose your **financial year** or a custom date range' },
      { num: 5, text: 'Tap **View**, then hit the **Download** button to save the file' },
    ],
  },

  zerodha: {
    name: 'Zerodha',
    accentColor: '#387ED1',
    logo: 'Z',
    reportName: 'Tradebook',
    tabs: null,
    steps: [
      { num: 1, text: 'Log in to **Console** at console.zerodha.com' },
      { num: 2, text: 'Click on **Reports** in the top navigation' },
      { num: 3, text: 'Click on **Tradebook**' },
      { num: 4, text: 'Set the **Segment** to **Equity**' },
      { num: 5, text: 'Select your **date range**, then click the **arrow (→)** button to load' },
      { num: 6, text: 'Hit the **Download** button to save the file' },
    ],
  },

  angleone: ANGELONE,
  angelone: ANGELONE,
}
// ───────────────────────────────────────────────────────────────────────────────

// Renders text with **bold** markers
const StepText = ({ text }) => {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  return (
    <span className="fu-step-text">
      {parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : part
      )}
    </span>
  )
}

const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const FileUpload = ({ selected_broker = 'zerodha', onDataUpload }) => {
  const brokerKey = selected_broker?.toLowerCase().replace(/\s+/g, '')
  const broker = BROKER_INSTRUCTIONS[brokerKey] || null
  // AngelOne has no reliable in-app deep link, so default to the Website tab
  // (index 0) on every device. It's the tab most likely to land the user
  // exactly on the right report page instead of just opening the app cold.
  const [activeTab, setActiveTab] = useState(0)
  const [doneSteps, setDoneSteps] = useState({})

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const MAX_FILE_SIZE = 10 * 1024 * 1024
  const uploadBtnRef = useRef(null)
  const fileInputRef = useRef(null)

  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [fileSelected, setFileSelected] = useState(false)
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')

  const allowedTypes = [
    'text/csv',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ]
  const validExtensions = ['.csv', '.xls', '.xlsx']

  const isValidFile = (file) => {
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase()
    return validExtensions.includes(ext) && (allowedTypes.includes(file.type) || file.type === '')
  }

  const handleDragOver = (e) => { e.preventDefault(); setIsDragOver(true) }
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragOver(false) }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = e.dataTransfer.files
    if (files.length > 0) handleFileUpload(files[0])
  }

  const handleFileSelect = (e) => {
    const files = e.target.files
    if (files.length > 0) handleFileUpload(files[0])
  }

  const handleFileUpload = (file) => {
    setError('')
    if (!isValidFile(file)) {
      setError('Only CSV or Excel files (.csv, .xls, .xlsx) work here.')
      return
    }
    if (file.size > MAX_FILE_SIZE) {
      setError('That file is over 10 MB. Try a shorter date range.')
      return
    }
    setSelectedFile(file)
    setFileName(file.name)
    setFileSelected(true)
    setTimeout(() => { uploadBtnRef.current?.click() }, 0)
  }

  const handleUploadClick = async () => {
    if (!selectedFile) { setError('Choose a file first.'); return }
    const formData = new FormData()
    formData.append('file', selectedFile)
    setIsUploading(true)
    setError('')
    try {
      const res = await axios.post(
        `${ENV.BASE_API_URL}/api/upload-trades/`,
        formData,
        {
          params: { broker: selected_broker },
          headers: {
            Authorization: `Bearer ${localStorage.getItem('jwtToken')}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      )
      onDataUpload(res.data)
    } catch (err) {
      setError('The upload did not go through. Check your connection and try again.')
    } finally {
      setIsUploading(false)
    }
  }

  const activeSteps = broker?.tabs
    ? broker.tabs[activeTab].steps
    : broker?.steps

  const handleOpenBroker = () => {
    const getLink = BROKER_LINKS[brokerKey]
    if (!getLink) return
    window.open(getLink(isMobileDevice()), '_blank', 'noopener,noreferrer')
  }

  const stepKey = (num) => `${activeTab}-${num}`
  const toggleStep = (num) =>
    setDoneSteps((prev) => ({ ...prev, [stepKey(num)]: !prev[stepKey(num)] }))

  const removeFile = () => {
    setFileSelected(false)
    setFileName('')
    setSelectedFile(null)
    setError('')
    if (fileInputRef.current) fileInputRef.current.value = null
  }

  const openPicker = () => fileInputRef.current?.click()
  const onZoneKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      openPicker()
    }
  }

  return (
    <div className="fu">

      {/* Left: how to get the file */}
      {broker ? (
        <section className="fu-guide" aria-labelledby="fu-guide-title">
          <div className="fu-guide-head">
            <div className="fu-badge" style={{ background: broker.accentColor }} aria-hidden="true">
              {broker.logo}
            </div>
            <h2 className="fu-h" id="fu-guide-title">
              Get your <strong>{broker.reportName}</strong> from {broker.name}
            </h2>
          </div>

          {BROKER_LINKS[brokerKey] && (
            <div className="fu-open-row">
              <button
                type="button"
                className="fu-open"
                style={{ '--brand': broker.accentColor }}
                onClick={handleOpenBroker}
              >
                Open {broker.name}
              </button>
              <span className="fu-open-hint">Opens in a new tab</span>
            </div>
          )}

          {broker.tabs && (
            <div className="fu-tabs" role="tablist" aria-label="Website or app">
              {broker.tabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === idx}
                  className={`fu-tab ${activeTab === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(idx)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <ol className="fu-steps">
            {activeSteps.map((step) => {
              const done = !!doneSteps[stepKey(step.num)]
              return (
                <li key={step.num}>
                  <button
                    type="button"
                    className={`fu-step ${done ? 'is-done' : ''}`}
                    aria-pressed={done}
                    onClick={() => toggleStep(step.num)}
                  >
                    <span className="fu-mark">{done ? <CheckIcon /> : step.num}</span>
                    <StepText text={step.text} />
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      ) : (
        <section className="fu-guide fu-guide--soon">
          <p className="fu-soon-title">
            The guide for <strong style={{ textTransform: 'capitalize' }}>{selected_broker}</strong> is coming soon.
            You can still upload your file.
          </p>
        </section>
      )}

      {/* Right: upload */}
      <section className="fu-upload" aria-labelledby="fu-up-title">
        <h2 className="fu-h" id="fu-up-title">Upload your file</h2>

        {!fileSelected ? (
          <div
            className={`fu-zone ${isDragOver ? 'is-over' : ''}`}
            role="button"
            tabIndex={0}
            aria-label="Choose a file to upload, or drop it here"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={openPicker}
            onKeyDown={onZoneKey}
          >
            <svg className="fu-zone-icon" width="40" height="40" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p className="fu-zone-title">Drop your file here</p>
            <p className="fu-zone-or">or <span className="fu-link">browse</span></p>
            <p className="fu-zone-types">.csv, .xls, .xlsx · 10 MB max</p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv, .xls, .xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
          </div>
        ) : (
          <div className="fu-file">
            <div className="fu-file-main">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <div className="fu-file-text">
                <span className="fu-file-name">{fileName}</span>
                <span className="fu-file-size">
                  {selectedFile ? formatFileSize(selectedFile.size) : ''}
                </span>
              </div>
              <button type="button" className="fu-remove" onClick={removeFile} disabled={isUploading}>
                Remove
              </button>
            </div>

            <button
              type="button"
              className="fu-submit"
              ref={uploadBtnRef}
              onClick={handleUploadClick}
              disabled={isUploading}
            >
              {isUploading ? 'Reading your file…' : error ? 'Try again' : 'Analyze my trades'}
            </button>
          </div>
        )}

        {error && (
          <p className="fu-error" role="alert">{error}</p>
        )}

        <div className="fu-links">
          <Link to="/privacy-policy">Privacy policy</Link>
          <Link to="/demo">View the demo instead</Link>
        </div>
      </section>

    </div>
  )
}

export default FileUpload