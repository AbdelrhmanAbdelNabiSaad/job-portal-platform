import Card from "./Card";

export default function StatCard({label, value}) {
    return (
        <>
            <Card className="p-4">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
            </Card>
        </>
    )
}