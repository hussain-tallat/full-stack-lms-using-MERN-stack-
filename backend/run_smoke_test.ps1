$api = 'http://localhost:5500/api'
Write-Output 'SMOKE TEST START'
try {
  Write-Output '1) Admin login'
  $admin = Invoke-RestMethod -Uri "$api/auth/login" -Method Post -Body (ConvertTo-Json @{ email='admin@lms.com'; password='admin123' }) -ContentType 'application/json' -TimeoutSec 15
  $adminToken = $admin.data.token
  Write-Output "Admin login OK (token len: $($adminToken.Length))"

  Write-Output '2) Create course as Admin'
  $course = Invoke-RestMethod -Uri "$api/courses" -Method Post -Headers @{ Authorization = "Bearer $adminToken" } -Body (ConvertTo-Json @{ title='SMOKE Web Dev'; description='Smoke test course' }) -ContentType 'application/json'
  $courseId = $course.data._id
  Write-Output "Course created: $courseId"

  Write-Output '3) Get an instructor'
  $users = Invoke-RestMethod -Uri "$api/users" -Method Get -Headers @{ Authorization = "Bearer $adminToken" }
  $instr = $users.data | Where-Object { $_.role -eq 'instructor' } | Select-Object -First 1
  $instrId = $instr._id
  Write-Output "Instructor: $($instr.email) ($instrId)"

  Write-Output '4) Assign instructor to course'
  $assign = Invoke-RestMethod -Uri "$api/courses/$courseId/assign-instructor" -Method Put -Headers @{ Authorization = "Bearer $adminToken" } -Body (ConvertTo-Json @{ instructorId = $instrId }) -ContentType 'application/json'
  Write-Output "Assign response: $($assign.message)"

  Write-Output '5) Instructor login'
  $instrLogin = Invoke-RestMethod -Uri "$api/auth/login" -Method Post -Body (ConvertTo-Json @{ email=$instr.email; password='instructor123' }) -ContentType 'application/json'
  $instrToken = $instrLogin.data.token
  Write-Output "Instructor login OK (token len: $($instrToken.Length))"

  Write-Output '6) Instructor creates a lesson'
  $lesson = Invoke-RestMethod -Uri "$api/courses/$courseId/lessons" -Method Post -Headers @{ Authorization = "Bearer $instrToken" } -Body (ConvertTo-Json @{ title='SMOKE Lesson 1'; content='Content'; duration=10 }) -ContentType 'application/json'
  $lessonId = $lesson.data._id
  Write-Output "Lesson created: $lessonId"

  Write-Output '7) Student login'
  $stuLogin = Invoke-RestMethod -Uri "$api/auth/login" -Method Post -Body (ConvertTo-Json @{ email='student@lms.com'; password='student123' }) -ContentType 'application/json'
  $stuToken = $stuLogin.data.token
  Write-Output "Student login OK (token len: $($stuToken.Length))"

  Write-Output '8) Student enrolls'
  $enroll = Invoke-RestMethod -Uri "$api/enrollments" -Method Post -Headers @{ Authorization = "Bearer $stuToken" } -Body (ConvertTo-Json @{ courseId = $courseId }) -ContentType 'application/json'
  Write-Output "Enroll response: $($enroll.message)"

  Write-Output '9) Student marks lesson complete'
  $complete = Invoke-RestMethod -Uri "$api/progress/complete" -Method Post -Headers @{ Authorization = "Bearer $stuToken" } -Body (ConvertTo-Json @{ lessonId = $lessonId; courseId = $courseId }) -ContentType 'application/json'
  Write-Output "Complete response: $($complete.message)"

  Write-Output '10) Get course progress'
  $progress = Invoke-RestMethod -Uri "$api/progress/course/$courseId" -Method Get -Headers @{ Authorization = "Bearer $stuToken" }
  Write-Output "Completion percentage: $($progress.data.completionPercentage)"

  Write-Output '--- SMOKE TEST SUCCESS ---'
  exit 0
} catch {
  Write-Output '--- SMOKE TEST FAILED ---'
  Write-Output $_ | Format-List * -Force
  exit 1
}