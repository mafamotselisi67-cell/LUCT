# TODO List for Lecturer Ratings Feature

## Completed Tasks
- [x] Fixed backend association alias in models/index.js (added 'Classes' alias to Course.hasMany)
- [x] Fixed getAllCoursesAndLectures controller to use correct alias 'Classes'
- [x] Fixed getCoursesAndLecturesByStream controller to use correct alias 'Classes'
- [x] Added missing getClassesByStream function import in classRoutes.js
- [x] Tested /api/courses/all-with-lectures endpoint - now returns courses with lectures
- [x] Tested /api/classes endpoint - returns all classes

## Pending Tasks
- [ ] Update frontend App.js to import and use LecturerRatings for lecturer/ratings route
- [ ] Fix LecturerDashboardHome.js to calculate average rating from 'score' field instead of 'average_score'
- [ ] Test lecturer ratings page displays correctly
- [ ] Verify dashboard home shows accurate average rating

## Notes
- Backend API /api/ratings/lecturer/:id is working correctly
- Frontend LecturerRatings.js component is properly implemented
- PRL courses and classes now work with new endpoints
