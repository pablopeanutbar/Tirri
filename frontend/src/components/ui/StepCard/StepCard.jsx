function StepCard({ number, title, description }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-start">

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white text-lg shadow-sm shadow-blue-500/10">
        {number}
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-800">
        {title}
      </h3>

      <p className="mt-3 text-slate-500 text-sm leading-relaxed">
        {description}
      </p>

    </div>
  );
}

export default StepCard;