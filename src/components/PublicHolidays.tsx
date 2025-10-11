import { useQuery } from "@tanstack/react-query";
import { getPublicHoliday } from "../api/api";


const PublicHolidays = () => {
  const selectedCountry = "NL"; // useState не нужен, если не изменяется

  const { data: publicHolidays, isLoading: isHolidaysLoading } = useQuery({
    queryKey: ["holidays", selectedCountry],
    queryFn: () => getPublicHoliday(selectedCountry),
  });

  if (isHolidaysLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="container paper margin-top-large">
      <h1>Public Holidays</h1>
      <ul>
        {publicHolidays?.map((holiday) => (
          <li key={holiday.id}>
            {new Date(holiday.startDate).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
            })}{" "}
            -{" "}
            {Array.isArray(holiday.name)
              ? holiday.name[0].text
              : holiday.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PublicHolidays;
