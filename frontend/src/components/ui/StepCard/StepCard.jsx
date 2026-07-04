function StepCard({ number, title, description }) {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-md">

      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
        {number}
      </div>

      <h3 className="mt-6 text-2xl font-semibold">
        {title}
      </h3>

      <p className="mt-4 text-gray-600">
        {description}
      </p>

    </div>
  );
}

export default StepCard;