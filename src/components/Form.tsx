import { useState, useEffect, ChangeEvent, FormEvent, KeyboardEvent } from 'react';
import './Form.css';
import loanImage from '../assets/april.png';
import sdk, { initializeSdk } from '../uipath';
import { resolveAssetUrl } from './utils';

interface FormData {
applicantName: string;
loanAmount: string;
creditScore: string;
riskFactor: string;
reviewerComments: string;
}

interface LoanHistory {
id: number;
loanType: string;
amount: number;
processingDate: string;
status: string;
duration: string;
}

type TabType = 'review' | 'applicant' | 'application';

const Form = () => {
const [activeTab, setActiveTab] = useState<TabType>('review');
const [formData, setFormData] = useState<FormData>({
  applicantName: '',
  loanAmount: '',
  creditScore: '',
  riskFactor: '',
  reviewerComments: ''
});
const [loanHistory, setLoanHistory] = useState<LoanHistory[]>([]);
const [isLoadingHistory, setIsLoadingHistory] = useState(false);
const [hasLoadedHistory, setHasLoadedHistory] = useState(false);

useEffect(() => {
  sdk.taskEvents.getTaskDetailsFromActionCenter((data: any) => {
    console.log('data from action center', data);
    if (data.data) {
      setFormData(data.data);
    }

    if (data.baseUrl && data.orgName && data.tenantName && data.token) {
      initializeSdk({
        baseUrl: data.baseUrl,
        orgName: data.orgName,
        tenantName: data.tenantName,
        token: data.token
      });
    }

    if (data.newToken) {
      sdk.updateToken(data.newToken);
    }
  });
  sdk.taskEvents.initializeInActionCenter();
}, []);

// Load loan history data only when switching to applicant tab
useEffect(() => {
  if (activeTab === 'applicant' && !hasLoadedHistory && !isLoadingHistory) {
    const loadLoanHistory = async () => {
      try {
        setIsLoadingHistory(true);
        const response = await sdk.entities.getRecordsById('529093a4-1fc6-f011-8195-6045bd0240b6', {
          pageSize: 5,
          expansionLevel: 1
        });
        console.log('Loan history response:', response);

        // Map the response to LoanHistory format
        if (response && response.items) {
          const mappedHistory = response.items.map((record: any, index: number) => ({
            id: index + 1,
            loanType: record.loanType || record.LoanType || 'N/A',
            amount: record.amount || record.Amount || 0,
            processingDate: record.processingDate || record.Date || new Date().toISOString(),
            status: record.status || record.Status || 'Unknown',
            duration: record.duration || record.Duration || 'N/A'
          }));
          setLoanHistory(mappedHistory);
        }
        setHasLoadedHistory(true);
      } catch (error) {
        console.error('Error loading loan history:', error);
        // Set empty array or fallback data on error
        setLoanHistory([]);
        setHasLoadedHistory(true);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    loadLoanHistory();
  }
}, [activeTab, hasLoadedHistory, isLoadingHistory]);

const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  const { name, value } = e.target;
  const updatedData = {
    ...formData,
    [name]: value
  }
  setFormData(updatedData);
  sdk.taskEvents.dataChanged(updatedData);
};

const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
  // Prevent decimal point (.) and 'e' from being entered in Risk Factor field
  if (e.currentTarget.name === 'riskFactor' && (e.key === '.' || e.key === 'e' || e.key === 'E')) {
    e.preventDefault();
  }
};

const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};

const handleAccept = () => {
  console.log('Form accepted:', formData);
  sdk.taskEvents.completeTask('Accept', formData);
};

const handleReject = () => {
  console.log('Form rejected:', formData);
  sdk.taskEvents.completeTask('Reject', formData);
};

// Check if required fields are filled
const isFormValid = formData.riskFactor && formData.riskFactor !== '';

return (
  <form className="form-container" onSubmit={handleSubmit}>
    <div className="form-section">
      <div className="form-header">
        <div className="form-header-content">
          <div className="form-header-logo">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2.5" fill="none"/>
              <path d="M15 24L21 30L33 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="form-header-title">
            <h1>Loan Application Review</h1>
            <p>Review and approve loan applications</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button
          type="button"
          className={`tab-button ${activeTab === 'review' ? 'active' : ''}`}
          onClick={() => setActiveTab('review')}
        >
          Review Application
        </button>
        <button
          type="button"
          className={`tab-button ${activeTab === 'applicant' ? 'active' : ''}`}
          onClick={() => setActiveTab('applicant')}
        >
          Applicant Details
        </button>
        <button
          type="button"
          className={`tab-button ${activeTab === 'application' ? 'active' : ''}`}
          onClick={() => setActiveTab('application')}
        >
          Attachments
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {/* Review Application Tab */}
        {activeTab === 'review' && (
          <div className="tab-panel">
            <h2>Application Details</h2>

            <div className="form-group">
              <label htmlFor="applicantName">Applicant Name</label>
              <input
                type="text"
                id="applicantName"
                name="applicantName"
                value={formData.applicantName}
                onChange={handleChange}
                placeholder="Enter applicant name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="loanAmount">Loan Amount</label>
              <input
                type="number"
                id="loanAmount"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                placeholder="Enter loan amount"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label htmlFor="creditScore">Credit Score</label>
              <input
                type="number"
                id="creditScore"
                name="creditScore"
                value={formData.creditScore}
                onChange={handleChange}
                placeholder="Enter credit score"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label htmlFor="riskFactor">Risk Factor</label>
              <input
                type="number"
                id="riskFactor"
                name="riskFactor"
                value={formData.riskFactor}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="Enter risk factor"
                step="1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reviewerComments">Reviewer Comments</label>
              <textarea
                id="reviewerComments"
                name="reviewerComments"
                value={formData.reviewerComments}
                onChange={handleChange}
                placeholder="Enter reviewer comments"
                rows={4}
              />
            </div>

            <div className="form-buttons">
              <button type="button" className="accept-button" onClick={handleAccept} disabled={!isFormValid}>
                Accept
              </button>
              <button type="button" className="reject-button" onClick={handleReject} disabled={!isFormValid}>
                Reject
              </button>
            </div>
          </div>
        )}

        {/* Applicant Details Tab */}
        {activeTab === 'applicant' && (
          <div className="tab-panel">
            <h2>Loan History</h2>
            {isLoadingHistory ? (
              <div className="loading-message">Loading loan history...</div>
            ) : loanHistory.length === 0 ? (
              <div className="empty-message">No loan history available in Data Fabric</div>
            ) : (
              <div className="loan-history-grid">
                <table className="loan-history-table">
                  <thead>
                    <tr>
                      <th>Loan Type</th>
                      <th>Amount</th>
                      <th>Processing Date</th>
                      <th>Duration</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loanHistory.map((loan) => (
                      <tr key={loan.id}>
                        <td>{loan.loanType}</td>
                        <td>{loan.amount.toLocaleString()}</td>
                        <td>{loan.processingDate}</td>
                        <td>{loan.duration}</td>
                        <td>
                          <span className={`status-badge ${loan.status.toLowerCase()}`}>
                            {loan.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Attachments Tab */}
        {activeTab === 'application' && (
          <div className="tab-panel">
            <h2>Attachments</h2>
            <div className="application-image-container">
              <img
                src="https://uipath-apps-dev.azureedge.net/codedapps/ID3cd916e2e11e44a794c9185d934c62f1/75efb469-093a-41a1-bb70-a9fd2295cf03/assets/april-Cxzcp9iF.png"
                alt="Attachment"
                className="application-image"
              />
              <p className="image-caption">Attachment Preview</p>
            </div>
          </div>
        )}
      </div>
    </div>
  </form>
);
};

export default Form;