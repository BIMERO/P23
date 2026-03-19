import Card from "../../components/Card";

const RententionCard = () => {
  const radius = 80;
  const centerX = 100;
  const centerY = 100;

  const startAngle = 165;
  const endAngle = 15;
  const totalAngle = startAngle - endAngle;

  const angles = (angle: number) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: centerX + radius * Math.cos(rad),
      y: centerY - radius * Math.sin(rad),
    };
  };

  const start = angles(startAngle);
  const end = angles(endAngle);

  const d = `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y}`;

  const strokeWidth = 40;
  const progress = 58 / 100;
  const gap = 0.18;

  const progressAngle = startAngle - (progress - gap) * totalAngle;

  const tilt = 1;
  const angleRad = ((progressAngle + tilt) * Math.PI) / 180;

  const innerOffset = strokeWidth / 2 + 10;
  const outerOffset = strokeWidth / 2 + 10;

  const x1 = centerX + (radius - innerOffset) * Math.cos(angleRad);
  const y1 = centerY - (radius - innerOffset) * Math.sin(angleRad);

  const x2 = centerX + (radius + outerOffset) * Math.cos(angleRad);
  const y2 = centerY - (radius + outerOffset) * Math.sin(angleRad);

  return (
    <Card
      title="Retention Rate"
      dropdown={true}
      dropdownName="Weekly"
      icon={true}
      className="bg-[#F9FFFF]"
    >
      <div className="flex items-center justify-center h-full">
        <svg width="189" height="140" viewBox="0 40 200 30">
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#021717" />
              <stop offset="100%" stopColor="#DFF4F5" />
            </linearGradient>
          </defs>

          <path
            d={d}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="40"
            strokeLinecap="butt"
          />

          <path
            d={d}
            fill="none"
            stroke="url(#grad)"
            strokeWidth="40"
            strokeLinecap="butt"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - progress + gap}
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />

          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#021717"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <text
            x="100"
            y="90"
            textAnchor="middle"
            fontSize="36"
            fontWeight="bold"
            fill="#333"
          >
            {58}
          </text>
        </svg>
      </div>
    </Card>
  );
};

export default RententionCard;
