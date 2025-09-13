import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Fingerprint, Eye, FileText, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ProgressBar from '../components/ProgressBar';
import FileUpload from '../components/FileUpload';
import Input from '../components/Input';
import Button from '../components/Button';

const VerificationPage: React.FC = () => {
  const { verificationState, verifyIris, verifyFingerprint, verifyDocuments, isAuthenticated } = useAuth();
  const [currentPhase, setCurrentPhase] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [panError, setPanError] = useState('');
  const [authorCADFile, setAuthorCADFile] = useState<File | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    // Determine current phase based on verification state
    if (verificationState.irisVerified && verificationState.fingerprintVerified && verificationState.documentVerified) {
      navigate('/vote');
    } else if (verificationState.irisVerified && verificationState.fingerprintVerified) {
      setCurrentPhase(3);
    } else if (verificationState.irisVerified) {
      setCurrentPhase(2);
    } else {
      setCurrentPhase(1);
    }
  }, [verificationState, navigate]);

  const handleIrisUpload = async (file: File) => {
    setIsLoading(true);
    setError('');
    try {
      await verifyIris(file);
      setCurrentPhase(2);
    } catch (err) {
      setError('Iris verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFingerprintUpload = async (file: File) => {
    setIsLoading(true);
    setError('');
    try {
      await verifyFingerprint(file);
      setCurrentPhase(3);
    } catch (err) {
      setError('Fingerprint verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDocumentVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setPanError('');

    // Validate PAN format
    if (!panNumber.match(/^[A-Z]{5}[0-9]{4}[A-Z]$/)) {
      setPanError('Please enter a valid PAN in the format ABCDE1234F');
      setIsLoading(false);
      return;
    }

    if (!authorCADFile) {
      setError('Please upload your AuthorCAD document');
      setIsLoading(false);
      return;
    }

    try {
      const success = await verifyDocuments(authorCADFile, panNumber);
      if (success) {
        navigate('/vote');
      } else {
        setError('Document verification failed. Please check your PAN number and try again.');
      }
    } catch (err) {
      setError('An error occurred during verification. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderPhaseContent = () => {
    switch (currentPhase) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <Eye className="mx-auto h-12 w-12 text-blue-600" />
              <h3 className="mt-2 text-xl font-semibold text-gray-900">Iris Scan Verification</h3>
              <p className="mt-1 text-sm text-gray-500">
                Please capture or upload your iris scan for biometric verification
              </p>
            </div>
            
            <FileUpload
              label="Iris Scan"
              accept="image/*"
              onFileSelect={handleIrisUpload}
              description="Upload a clear image of your iris for verification"
            />
            
            <Button
              onClick={() => {}}
              isLoading={isLoading}
              disabled={isLoading}
              fullWidth
            >
              Verify Iris Scan
            </Button>
          </motion.div>
        );
      
      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <Fingerprint className="mx-auto h-12 w-12 text-blue-600" />
              <h3 className="mt-2 text-xl font-semibold text-gray-900">Fingerprint Verification</h3>
              <p className="mt-1 text-sm text-gray-500">
                Place your thumb and finger on the scanner for verification
              </p>
            </div>
            
            <FileUpload
              label="Fingerprint Scan"
              accept="image/*"
              onFileSelect={handleFingerprintUpload}
              description="Upload a clear image of your fingerprint for verification"
            />
            
            <Button
              onClick={() => {}}
              isLoading={isLoading}
              disabled={isLoading}
              fullWidth
            >
              Verify Fingerprint
            </Button>
          </motion.div>
        );
      
      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <FileText className="mx-auto h-12 w-12 text-blue-600" />
              <h3 className="mt-2 text-xl font-semibold text-gray-900">Document Verification</h3>
              <p className="mt-1 text-sm text-gray-500">
                Upload your AuthorCAD and enter your PAN Number to complete identity verification
              </p>
            </div>
            
            <form onSubmit={handleDocumentVerification}>
              <FileUpload
                label="AuthorCAD Document"
                accept=".pdf,.jpg,.jpeg,.png"
                onFileSelect={(file) => setAuthorCADFile(file)}
                description="Upload your AuthorCAD document for verification"
              />
              
              <Input
                id="panNumber"
                label="PAN Number"
                value={panNumber}
                onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                placeholder="ABCDE1234F"
                error={panError}
                required
                pattern="[A-Z]{5}[0-9]{4}[A-Z]"
                maxLength={10}
              />
              
              <div className="mt-4 text-xs text-gray-600 bg-gray-50 p-3 rounded-md">
                <p>
                  Please enter your 10-character Permanent Account Number (PAN) in the format ABCDE1234F.
                  This will be cross-verified against your Aadhaar-linked PAN record for identity assurance.
                  Ensure the name on your PAN matches the document submitted for AuthorCAD verification.
                </p>
              </div>
              
              <div className="mt-6">
                <Button
                  type="submit"
                  isLoading={isLoading}
                  disabled={isLoading}
                  fullWidth
                >
                  Complete Verification
                </Button>
              </div>
            </form>
          </motion.div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          Multi-Phase Identity Verification
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Complete all verification steps to access the voting interface
        </p>
        
        <div className="mt-8 bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10 border border-gray-200">
          <ProgressBar
            steps={['Iris Scan', 'Fingerprint', 'Documents']}
            currentStep={currentPhase}
          />
          
          {error && (
            <div className="mt-4 mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
              {error}
            </div>
          )}
          
          <div className="mt-8">
            {renderPhaseContent()}
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center">
              <CheckCircle className={`h-5 w-5 ${verificationState.irisVerified ? 'text-green-500' : 'text-gray-300'}`} />
              <span className="ml-2 text-sm text-gray-600">Iris Verification</span>
              {verificationState.irisVerified && <span className="ml-auto text-xs text-green-500">Completed</span>}
            </div>
            
            <div className="flex items-center mt-2">
              <CheckCircle className={`h-5 w-5 ${verificationState.fingerprintVerified ? 'text-green-500' : 'text-gray-300'}`} />
              <span className="ml-2 text-sm text-gray-600">Fingerprint Verification</span>
              {verificationState.fingerprintVerified && <span className="ml-auto text-xs text-green-500">Completed</span>}
            </div>
            
            <div className="flex items-center mt-2">
              <CheckCircle className={`h-5 w-5 ${verificationState.documentVerified ? 'text-green-500' : 'text-gray-300'}`} />
              <span className="ml-2 text-sm text-gray-600">Document Verification</span>
              {verificationState.documentVerified && <span className="ml-auto text-xs text-green-500">Completed</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerificationPage;