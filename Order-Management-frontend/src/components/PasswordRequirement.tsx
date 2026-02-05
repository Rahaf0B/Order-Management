import { Check, X } from "lucide-react";
import type { PasswordRequirementProps } from "../interfaces/passwordRequirementProps.interface";

export function PasswordRequirement({ met, text }: PasswordRequirementProps) {
    return (
      <div className="flex items-center text-sm">
        {met ? (
          <Check className="h-4 w-4 text-gray-900 mr-2" />
        ) : (
          <X className="h-4 w-4 text-red-600 mr-2" />
        )}
        <span className={met ? 'text-gray-900' : 'text-red-600'}>{text}</span>
      </div>
    );
  }