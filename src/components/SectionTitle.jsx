function SectionTitle({ badge, title, subtitle, rightLink }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        {badge && (
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
            {badge}
          </span>
        )}
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      {rightLink && (
        <a href="#" className="text-sm text-blue-600 hover:underline">
          {rightLink} →
        </a>
      )}
    </div>
  );
}

export default SectionTitle;
