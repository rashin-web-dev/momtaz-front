import React from 'react';

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    imageUrl?: string;
  };
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow-md">
      {course.imageUrl && (
        <img src={course.imageUrl} alt={course.title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4">
        <h3 className="text-xl font-bold">{course.title}</h3>
        <p className="text-gray-600">{course.description}</p>
      </div>
    </div>
  );
};

export default CourseCard; 