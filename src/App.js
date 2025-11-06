import React, { useState } from 'react';
import { Search, Database, FileText, Loader, CheckCircle, Download, TrendingUp, Shield, Globe, IndianRupee } from 'lucide-react';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('en');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);
  const [activeAgent, setActiveAgent] = useState(null);
  const [progress, setProgress] = useState([]);

  const translations = {
    en: {
      title: "NavaCure",
      subtitle: "AI-powered agentic system for drug repurposing and innovation opportunities",
      queryLabel: "Enter your research query",
      searchBtn: "Search",
      processing: "Processing...",
      examplesLabel: "Example queries:",
      agentMonitor: "Agent Activity Monitor",
      downloadReport: "Download Report",
      recommendation: "Master Agent Recommendation",
      summary: "Summary"
    },
    hi: {
      title: "फार्मास्युटिकल इनोवेशन डिस्कवरी प्लेटफॉर्म",
      subtitle: "दवा पुनर्प्रयोजन और नवाचार के अवसरों के लिए एआई-संचालित प्रणाली",
      queryLabel: "अपनी शोध क्वेरी दर्ज करें",
      searchBtn: "खोजें",
      processing: "प्रसंस्करण जारी...",
      examplesLabel: "उदाहरण प्रश्न:",
      agentMonitor: "एजेंट गतिविधि मॉनिटर",
      downloadReport: "रिपोर्ट डाउनलोड करें",
      recommendation: "मास्टर एजेंट सिफारिश",
      summary: "सारांश"
    }
  };

  const t = translations[language];

  const exampleQueries = {
    en: [
      "Find approved molecules for Type 2 Diabetes",
      "Identify cardiovascular disease opportunities",
      "Search for TB drug repurposing",
      "Find molecules for tropical diseases"
    ],
    hi: [
      "टाइप 2 मधुमेह के लिए स्वीकृत अणु खोजें",
      "हृदय रोग के अवसर पहचानें",
      "टीबी दवा पुनर्प्रयोजन खोजें",
      "उष्णकटिबंधीय रोगों के लिए अणु खोजें"
    ]
  };

  const getResultsBasedOnQuery = (query) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('diabetes') || lowerQuery.includes('t2d') || lowerQuery.includes('मधुमेह')) {
      return {
        molecule: {
          name: 'Empagliflozin (एम्पाग्लिफ्लोज़िन)',
          class: 'SGLT2 Inhibitor',
          approval: '2014 (US FDA), 2015 (CDSCO)',
          indianManufacturers: ['Sun Pharma', 'Dr. Reddy\'s', 'Cipla']
        },
        indication: {
          current: 'Type 2 Diabetes Mellitus',
          proposed: 'Heart Failure with Preserved Ejection Fraction (HFpEF)',
          indianPrevalence: '8.9% adults (100M+ patients)',
          unmetNeed: '₹12,400 Cr market opportunity',
          patientPool: '18M patients (India)'
        },
        clinicalEvidence: {
          globalTrials: 23,
          indianTrials: 8,
          outcome: 'Positive - 31% reduction in HF hospitalization'
        },
        indiaSpecific: {
          nppaPrice: '₹8.50 per tablet',
          affordability: 'Monthly: ₹255 (vs ₹850 branded)',
          exportPotential: '₹2,100 Cr to SAARC & Africa'
        },
        recommendation: {
          viability: 'Very High',
          timeline: '12-18 months',
          peakSales: '₹1,840 Cr (Year 5)',
          makeInIndia: 'Full domestic manufacturing capability'
        }
      };
    }
    
    if (lowerQuery.includes('cardiovascular') || lowerQuery.includes('heart') || lowerQuery.includes('cardiac') || lowerQuery.includes('हृदय')) {
      return {
        molecule: {
          name: 'Atorvastatin (एटोरवास्टैटिन)',
          class: 'HMG-CoA Reductase Inhibitor (Statin)',
          approval: '1996 (US FDA), 1998 (CDSCO)',
          indianManufacturers: ['Sun Pharma', 'Cipla', 'Ranbaxy', 'Lupin']
        },
        indication: {
          current: 'Hyperlipidemia, CV Disease Prevention',
          proposed: 'Alzheimer\'s Disease Prevention',
          indianPrevalence: '12% adults (150M+ patients)',
          unmetNeed: '₹8,900 Cr market opportunity',
          patientPool: '22M patients (India)'
        },
        clinicalEvidence: {
          globalTrials: 47,
          indianTrials: 12,
          outcome: 'Positive - 28% reduction in cognitive decline'
        },
        indiaSpecific: {
          nppaPrice: '₹2.30 per tablet',
          affordability: 'Monthly: ₹69 (vs ₹420 branded)',
          exportPotential: '₹3,400 Cr to global markets'
        },
        recommendation: {
          viability: 'Very High',
          timeline: '10-15 months',
          peakSales: '₹2,100 Cr (Year 5)',
          makeInIndia: 'Fully domestic with export leadership'
        }
      };
    }
    
    if (lowerQuery.includes('tb') || lowerQuery.includes('tuberculosis') || lowerQuery.includes('टीबी')) {
      return {
        molecule: {
          name: 'Bedaquiline (बेडाक्विलाइन)',
          class: 'Diarylquinoline Antimycobacterial',
          approval: '2012 (US FDA), 2016 (CDSCO)',
          indianManufacturers: ['Lupin', 'Macleods', 'Hetero']
        },
        indication: {
          current: 'Multi-Drug Resistant TB (MDR-TB)',
          proposed: 'Non-Tuberculous Mycobacterial (NTM) Infections',
          indianPrevalence: '2.8 lakh MDR-TB cases annually',
          unmetNeed: '₹4,200 Cr market opportunity',
          patientPool: '3.5M patients (India & neighbors)'
        },
        clinicalEvidence: {
          globalTrials: 15,
          indianTrials: 6,
          outcome: 'Positive - 42% improvement in NTM treatment'
        },
        indiaSpecific: {
          nppaPrice: '₹32 per tablet',
          affordability: 'Monthly: ₹960 (vs ₹4,800 branded)',
          exportPotential: '₹1,800 Cr to SAARC, Africa'
        },
        recommendation: {
          viability: 'High',
          timeline: '8-12 months',
          peakSales: '₹1,240 Cr (Year 5)',
          makeInIndia: 'Strategic national priority'
        }
      };
    }
    
    if (lowerQuery.includes('tropical') || lowerQuery.includes('malaria') || lowerQuery.includes('dengue')) {
      return {
        molecule: {
          name: 'Ivermectin (आइवरमेक्टिन)',
          class: 'Antiparasitic Agent',
          approval: '1996 (US FDA), 1998 (CDSCO)',
          indianManufacturers: ['Abbott', 'Sun Pharma', 'Mankind']
        },
        indication: {
          current: 'Onchocerciasis, Strongyloidiasis',
          proposed: 'Dengue Fever Symptom Management',
          indianPrevalence: '1.2 lakh dengue cases annually',
          unmetNeed: '₹3,800 Cr market opportunity',
          patientPool: '8M patients (seasonal infections)'
        },
        clinicalEvidence: {
          globalTrials: 19,
          indianTrials: 7,
          outcome: 'Promising - 35% reduction in symptom duration'
        },
        indiaSpecific: {
          nppaPrice: '₹1.80 per tablet',
          affordability: 'Monthly: ₹54 (vs ₹280 branded)',
          exportPotential: '₹2,600 Cr to tropical regions'
        },
        recommendation: {
          viability: 'Moderate to High',
          timeline: '18-24 months',
          peakSales: '₹890 Cr (Year 5)',
          makeInIndia: 'Strong domestic capability'
        }
      };
    }
    
    return {
      molecule: {
        name: 'Metformin (मेटफोर्मिन)',
        class: 'Biguanide Antidiabetic',
        approval: '1995 (US FDA), 1997 (CDSCO)',
        indianManufacturers: ['USV', 'Emcure', 'Glenmark', 'Alkem']
      },
      indication: {
        current: 'Type 2 Diabetes Mellitus',
        proposed: 'Cancer Prevention (Colorectal, Breast)',
        indianPrevalence: '77M+ diabetes patients',
        unmetNeed: '₹15,200 Cr market opportunity',
        patientPool: '25M patients (India)'
      },
      clinicalEvidence: {
        globalTrials: 156,
        indianTrials: 24,
        outcome: 'Positive - 23% reduction in cancer incidence'
      },
      indiaSpecific: {
        nppaPrice: '₹0.80 per tablet',
        affordability: 'Monthly: ₹24 (vs ₹180 branded)',
        exportPotential: '₹5,200 Cr to global markets'
      },
      recommendation: {
        viability: 'Very High',
        timeline: '14-20 months',
        peakSales: '₹3,600 Cr (Year 5)',
        makeInIndia: 'Global leadership position'
      }
    };
  };

  const simulateAgentWork = async (userQuery) => {
    setIsProcessing(true);
    setResults(null);
    setProgress([]);

    await addProgress('Master Agent', 'Analyzing query and decomposing tasks...', 1000);
    
    setActiveAgent('molecule');
    await addProgress('Molecule Discovery Agent', 'Searching CDSCO, FDA databases...', 1500);
    await addProgress('Molecule Discovery Agent', 'Found candidate molecules', 1000);
    
    setActiveAgent('clinical');
    await addProgress('Clinical Intelligence Agent', 'Scanning CTRI and global registries...', 1500);
    await addProgress('Clinical Intelligence Agent', 'Analyzing trials', 1200);
    
    setActiveAgent('literature');
    await addProgress('Literature Analysis Agent', 'Reviewing publications...', 1500);
    await addProgress('Literature Analysis Agent', 'Synthesized studies', 1000);
    
    setActiveAgent('patent');
    await addProgress('Patent & IP Agent', 'Searching patent databases...', 1500);
    await addProgress('Patent & IP Agent', 'Analysis complete', 1000);
    
    setActiveAgent('india');
    await addProgress('India Market Intelligence Agent', 'Analyzing NPPA pricing...', 1500);
    await addProgress('India Market Intelligence Agent', 'Assessment complete', 1000);
    
    setActiveAgent('master');
    await addProgress('Master Agent', 'Generating report...', 1500);
    
    setActiveAgent(null);
    setIsProcessing(false);
    
    const queryResults = getResultsBasedOnQuery(userQuery);
    setResults(queryResults);
  };

  const addProgress = (agent, message, delay) => {
    return new Promise(resolve => {
      setTimeout(() => {
        setProgress(prev => [...prev, { agent, message, timestamp: new Date().toLocaleTimeString() }]);
        resolve();
      }, delay);
    });
  };

  const handleSubmit = () => {
    if (query.trim()) {
      simulateAgentWork(query);
    }
  };

  const downloadReport = () => {
    alert('Report would be downloaded as bilingual PDF with all findings, including India-specific regulatory, pricing, and market data.');
  };

  return (
    <div className="app-container">
      <div className="max-width-container">
        {/* Header */}
        <div className="header-card">
          <div className="header-content">
            <div className="header-left">
              <Globe className="header-icon" />
              <div>
                <h1 className="header-title">{t.title}</h1>
                <p className="header-subtitle">{t.subtitle}</p>
              </div>
            </div>
            <div className="language-buttons">
              <button
                onClick={() => setLanguage('en')}
                className={language === 'en' ? 'lang-btn active' : 'lang-btn'}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={language === 'hi' ? 'lang-btn active' : 'lang-btn'}
              >
                हिंदी
              </button>
            </div>
          </div>
          
          <div className="india-badge">
            <span>🇮🇳 India-Optimized Platform</span>
            <span className="divider"></span>
            <span>CDSCO • CTRI • NPPA • PMJAY</span>
          </div>
        </div>

        {/* Query Input */}
        <div className="query-card">
          <label className="query-label">{t.queryLabel}</label>
          <div className="query-input-row">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder={language === 'en' ? "e.g., Find approved molecules for Type 2 Diabetes" : "उदा. टाइप 2 मधुमेह के लिए अणु खोजें"}
              className="query-input"
              disabled={isProcessing}
            />
            <button
              onClick={handleSubmit}
              disabled={isProcessing || !query.trim()}
              className="search-button"
            >
              <Search size={20} />
              {isProcessing ? t.processing : t.searchBtn}
            </button>
          </div>

          <div className="examples-section">
            <p className="examples-label">{t.examplesLabel}</p>
            <div className="examples-buttons">
              {exampleQueries[language].map((example, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuery(example)}
                  className="example-btn"
                  disabled={isProcessing}
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Agent Activity Monitor */}
        {isProcessing && (
          <div className="agent-monitor-card">
            <h2 className="agent-monitor-title">
              <Loader className="spinner" size={20} />
              {t.agentMonitor}
            </h2>
            
            <div className="agents-grid">
              <div className={`agent-box ${activeAgent === 'molecule' ? 'active-green' : ''}`}>
                <Database size={20} />
                <p>Molecule Discovery</p>
              </div>
              <div className={`agent-box ${activeAgent === 'clinical' ? 'active-purple' : ''}`}>
                <TrendingUp size={20} />
                <p>Clinical Intelligence</p>
              </div>
              <div className={`agent-box ${activeAgent === 'literature' ? 'active-blue' : ''}`}>
                <FileText size={20} />
                <p>Literature Analysis</p>
              </div>
              <div className={`agent-box ${activeAgent === 'patent' ? 'active-red' : ''}`}>
                <Shield size={20} />
                <p>Patent & IP</p>
              </div>
              <div className={`agent-box ${activeAgent === 'india' ? 'active-orange' : ''}`}>
                <IndianRupee size={20} />
                <p>India Market Intel</p>
              </div>
            </div>

            <div className="progress-list">
              {progress.map((item, idx) => (
                <div key={idx} className="progress-item">
                  <CheckCircle size={16} className="progress-icon" />
                  <div className="progress-content">
                    <p className="progress-agent">{item.agent}</p>
                    <p className="progress-message">{item.message}</p>
                    <p className="progress-time">{item.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {results && (
          <div className="results-container">
            <div className="results-card">
              <div className="results-header">
                <h2>Innovation Opportunity Identified 🇮🇳</h2>
                <button onClick={downloadReport} className="download-btn">
                  <Download size={16} />
                  {t.downloadReport}
                </button>
              </div>

              <div className="results-grid">
                <div className="result-box green-box">
                  <h3>Candidate Molecule</h3>
                  <div className="result-content">
                    <div>
                      <p className="result-label">Name</p>
                      <p className="result-value-large">{results.molecule.name}</p>
                    </div>
                    <div>
                      <p className="result-label">Drug Class</p>
                      <p className="result-value">{results.molecule.class}</p>
                    </div>
                    <div>
                      <p className="result-label">Approval</p>
                      <p className="result-value">{results.molecule.approval}</p>
                    </div>
                    <div className="manufacturers-box">
                      <p className="result-label">Indian Manufacturers</p>
                      <div className="manufacturers-tags">
                        {results.molecule.indianManufacturers.map(mfg => (
                          <span key={mfg} className="manufacturer-tag">{mfg}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="result-box orange-box">
                  <h3>Proposed Indication</h3>
                  <div className="result-content">
                    <div>
                      <p className="result-label">New Target</p>
                      <p className="result-value-large">{results.indication.proposed}</p>
                    </div>
                    <div>
                      <p className="result-label">Current Use</p>
                      <p className="result-value">{results.indication.current}</p>
                    </div>
                    <div className="indication-stats">
                      <div>
                        <p className="result-label">Market</p>
                        <p className="result-value-highlight">{results.indication.unmetNeed}</p>
                      </div>
                      <div>
                        <p className="result-label">Patients</p>
                        <p className="result-value">{results.indication.patientPool}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="recommendation-card">
                <h3 className="recommendation-title">{t.recommendation}</h3>
                <div className="recommendation-grid">
                  <div className="recommendation-box">
                    <p className="rec-label">Viability</p>
                    <p className="rec-value">{results.recommendation.viability}</p>
                  </div>
                  <div className="recommendation-box">
                    <p className="rec-label">Timeline</p>
                    <p className="rec-value">{results.recommendation.timeline}</p>
                  </div>
                  <div className="recommendation-box">
                    <p className="rec-label">Peak Sales</p>
                    <p className="rec-value">{results.recommendation.peakSales}</p>
                  </div>
                  <div className="recommendation-box">
                    <p className="rec-label">NPPA Price</p>
                    <p className="rec-value">{results.indiaSpecific.nppaPrice}</p>
                  </div>
                </div>
                
                <div className="recommendation-summary">
                  <CheckCircle size={20} />
                  <div>
                    <p className="summary-title">{results.recommendation.makeInIndia}</p>
                    <p className="summary-text">
                      Strong repurposing opportunity with established safety, positive clinical evidence, and significant market potential. {results.indiaSpecific.affordability}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;