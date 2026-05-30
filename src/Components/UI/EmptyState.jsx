import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function EmptyState({title, description}) {
    return (
        <>
            <div className="text-center py-16">
                <FontAwesomeIcon className="text-5xl text-blue-600 dark:text-blue-400" icon={faSearch} />
                <h3 className="text-xl font-medium text-gray-700 dark:text-gray-300 mb-1">{title}</h3>
                {description && <p className="text-xs text-gray-400">{description}</p>}
            </div>
        </>
    )
}