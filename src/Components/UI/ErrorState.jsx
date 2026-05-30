import { faFolder } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "../UI/Button";

export default function ErrorState({ message, onRetry }) {
  return (
    <>
      <div className="py-16 text-center">
        <div className="text-4xl mb-3">
          <FontAwesomeIcon icon={faFolder} />
        </div>
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Something Went Wrong
        </h3>
        <p className="text-sm text-gray-400 mb-4">
          {message || "Please Try Again"}
        </p>
        {onRetry && (
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Try Again
          </Button>
        )}
      </div>
    </>
  );
}