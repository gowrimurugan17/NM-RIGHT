import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Candidate } from '../types';

interface VotingContextType {
  hasVoted: boolean;
  candidates: Candidate[];
  submitVote: (candidateId: string) => Promise<boolean>;
}

const VotingContext = createContext<VotingContextType | undefined>(undefined);

export const VotingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [hasVoted, setHasVoted] = useState<boolean>(
    localStorage.getItem('hasVoted') === 'true'
  );

  // Mock candidate data
  const [candidates] = useState<Candidate[]>([
    {
      id: '1',
      name: 'Aditya Sharma',
      party: 'Progressive Alliance',
      symbol: 'lotus'
    },
    {
      id: '2',
      name: 'Priya Patel',
      party: 'Democratic Union',
      symbol: 'hand'
    },
    {
      id: '3',
      name: 'Rajiv Malhotra',
      party: 'National Front',
      symbol: 'bicycle'
    },
    {
      id: '4',
      name: 'Sunita Desai',
      party: "People's Coalition",
      symbol: 'elephant'
    }
  ]);

  const submitVote = async (candidateId: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // In a real app, this would send the vote to a backend API
        localStorage.setItem('hasVoted', 'true');
        setHasVoted(true);
        resolve(true);
      }, 1000);
    });
  };

  return (
    <VotingContext.Provider
      value={{
        hasVoted,
        candidates,
        submitVote,
      }}
    >
      {children}
    </VotingContext.Provider>
  );
};

export const useVoting = (): VotingContextType => {
  const context = useContext(VotingContext);
  if (context === undefined) {
    throw new Error('useVoting must be used within a VotingProvider');
  }
  return context;
};