import React from 'react';
import { Candidate } from '../types';
import Button from './Button';
import { Check } from 'lucide-react';

interface CandidateCardProps {
  candidate: Candidate;
  selected: boolean;
  onSelect: (id: string) => void;
  disabled: boolean;
}

const CandidateCard: React.FC<CandidateCardProps> = ({
  candidate,
  selected,
  onSelect,
  disabled,
}) => {
  // Map party symbols to Lucide icons or use a default
  const getPartySymbol = (symbol: string) => {
    switch (symbol.toLowerCase()) {
      case 'lotus':
        return '🪷';
      case 'hand':
        return '✋';
      case 'bicycle':
        return '🚲';
      case 'elephant':
        return '🐘';
      default:
        return '🗳️';
    }
  };

  return (
    <div
      className={`border rounded-lg p-4 transition-all ${
        selected
          ? 'border-green-500 bg-green-50 shadow-md'
          : 'border-gray-200 hover:border-blue-300 hover:shadow'
      } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
      onClick={() => !disabled && onSelect(candidate.id)}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center">
          <div className="text-3xl mr-3">{getPartySymbol(candidate.symbol)}</div>
          <div>
            <h3 className="font-medium text-lg">{candidate.name}</h3>
            <p className="text-sm text-gray-600">{candidate.party}</p>
          </div>
        </div>
        {selected && (
          <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center">
            <Check className="h-4 w-4 text-white" />
          </div>
        )}
      </div>
      <Button
        variant={selected ? 'primary' : 'outline'}
        onClick={() => !disabled && onSelect(candidate.id)}
        disabled={disabled}
        fullWidth
      >
        {selected ? 'Selected' : 'Select Candidate'}
      </Button>
    </div>
  );
};

export default CandidateCard;