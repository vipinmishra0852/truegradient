import { validatePassword } from '../lib/auth';

const PasswordRules = ({ password }) => {
  const rules = validatePassword(password);
  
  const ruleItems = [
    { key: 'minLength', text: 'At least 8 characters', valid: rules.minLength },
    { key: 'hasUppercase', text: 'One uppercase letter', valid: rules.hasUppercase },
    { key: 'hasLowercase', text: 'One lowercase letter', valid: rules.hasLowercase },
    { key: 'hasNumber', text: 'One number', valid: rules.hasNumber },
  ];
  
  return (
    <div className="mt-2 space-y-1">
      {ruleItems.map(({ key, text, valid }) => (
        <div key={key} className="flex items-center text-sm">
          {valid ? (
            <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          )}
          <span className={valid ? 'text-green-600' : 'text-red-600'}>{text}</span>
        </div>
      ))}
    </div>
  );
};

export default PasswordRules;