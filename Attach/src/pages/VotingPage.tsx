import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Vote, CheckCircle, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useVoting } from '../context/VotingContext';
import CandidateCard from '../components/CandidateCard';
import Button from '../components/Button';

const VotingPage: React.FC = () => {
  const { isAuthenticated, verificationState, user } = useAuth();
  const { candidates, submitVote, hasVoted } = useVoting();
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voteSuccess, setVoteSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated and verified
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const { irisVerified, fingerprintVerified, documentVerified } = verificationState;
    if (!(irisVerified && fingerprintVerified && documentVerified)) {
      navigate('/verification');
    }
  }, [isAuthenticated, verificationState, navigate]);

  useEffect(() => {
    // Check if user has already voted
    if (hasVoted) {
      setVoteSuccess(true);
    }
  }, [hasVoted]);

  const handleCandidateSelect = (id: string) => {
    setSelectedCandidate(id);
  };

  const handleVoteSubmit = async () => {
    if (!selectedCandidate) return;
    
    setIsSubmitting(true);
    try {
      const success = await submitVote(selectedCandidate);
      if (success) {
        setVoteSuccess(true);
      }
    } catch (error) {
      console.error('Error submitting vote:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (voteSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="sm:mx-auto sm:w-full sm:max-w-md text-center"
        >
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Vote Submitted Successfully</h2>
          <p className="mt-2 text-sm text-gray-600">
            Thank you for participating in the democratic process. Your vote has been recorded securely.
          </p>
          <div className="mt-8 bg-white py-6 px-4 shadow-lg sm:rounded-lg sm:px-10 border border-gray-200">
            <p className="text-gray-700">
              Your vote has been cast and securely recorded in our system. For security reasons, you cannot change your vote or view your selection again.
            </p>
            <div className="mt-6">
              <Button onClick={() => navigate('/')} fullWidth>
                Return to Home
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-3xl">
        <div className="text-center">
          <Vote className="mx-auto h-16 w-16 text-blue-600" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Vote Polling Interface
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Select your preferred candidate. You can only vote once.
          </p>
        </div>
        
        <div className="mt-8 bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10 border border-gray-200">
          <div className="mb-6 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-md flex items-start">
            <AlertTriangle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
            <p className="text-sm">
              <strong>Important:</strong> Your vote is confidential and secure. You can only vote once, and your selection cannot be changed after submission.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {candidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                selected={selectedCandidate === candidate.id}
                onSelect={handleCandidateSelect}
                disabled={isSubmitting}
              />
            ))}
          </div>
          
          <div className="mt-6">
            <Button
              onClick={handleVoteSubmit}
              disabled={!selectedCandidate || isSubmitting}
              isLoading={isSubmitting}
              fullWidth
            >
              Submit Vote
            </Button>
          </div>
          
          <div className="mt-4 text-center text-xs text-gray-500">
            By clicking "Submit Vote", you confirm that this is your final selection and cannot be changed.
          </div>
        </div>
      </div>
    </div>
  );
};

export default VotingPage;