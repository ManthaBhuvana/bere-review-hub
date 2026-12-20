-- =============================================================================
-- Friday Reflections 1–8 (23 October – 11 December 2026)
--
-- Run in Supabase AFTER friday-reflections.sql:
--   Dashboard → SQL Editor → New query → paste this whole file → Run.
-- Safe to re-run: a reflection that already exists (same slug) is left as it is.
--
-- These were posted on LinkedIn on the Fridays below, each following the
-- Monday article of the same week, so they go in already approved and dated in
-- the past: they appear in the /friday-reflection archive at once. The newest
-- reflection (18 December, "Feedback or Professional Growth?") stays on the
-- homepage. "Read this week's article" appears on each page once its article
-- is approved and live.
-- =============================================================================

alter table public.reflections disable trigger reflections_protocol;

insert into public.reflections
  (slug, title, body_md, key_insight, weekend_prompt, question, closing_quote, hashtags,
   related_article_id, seo_description, status, publish_at, approved_at)
values
  (
    -- Friday 2026-10-23
    'from-training-to-transformation',
    'From Training to Transformation',
    E'A teacher attends a workshop.\n\n'
    'Learns a new strategy.\n\n'
    'Returns to school with enthusiasm.\n\n'
    'But gradually, familiar classroom routines take over.\n\n'
    'What went wrong?\n\n'
    'Perhaps the problem was not the quality of the training but the absence of opportunities to implement, reflect, receive feedback and refine.\n\n'
    'Professional development should not end when the training programme concludes. That is precisely where its most important phase begins.',
    'The true value of a workshop is not measured by the number of participants, certificates distributed or hours completed. It is reflected in the changes that subsequently occur in classrooms.',
    'A question for educators',
    'What is one instructional practice from your most recent training programme that has become a permanent part of your teaching?',
    'Training introduces possibilities. Sustained professional learning transforms practice.',
    array['FridayReflection', 'TeacherProfessionalDevelopment', 'ProfessionalLearning', 'ClassroomTransformation'],
    (select id from public.articles where slug = 'why-one-day-teacher-training-rarely-transforms-classrooms'),
    'A workshop''s value shows in what changes in classrooms afterwards, not in certificates or hours. A Friday Reflection by Venugopal Bere.',
    'approved',
    '2026-10-23 06:00+05:30',
    now()
  ),
  (
    -- Friday 2026-10-30
    'administering-or-leading',
    'Administering or Leading?',
    E'A school administrator ensures that the timetable functions, records are maintained, examinations are conducted and institutional procedures are followed.\n\n'
    'An instructional leader goes further.\n\n'
    'An instructional leader asks:\n\n'
    'What are students learning?\n\n'
    'How effectively are teachers teaching?\n\n'
    'Where are learners struggling?\n\n'
    'What professional support do teachers need?\n\n'
    'Administrative efficiency keeps a school functioning. Instructional leadership helps it improve.\n\n'
    'Both are necessary, but one cannot substitute for the other.',
    'The most meaningful contribution of a school leader is not merely maintaining institutional order but developing the professional capacity of those who influence student learning every day.',
    'A question for school leaders',
    'How much of your working week is devoted to managing the school, and how much is devoted to improving teaching and learning?',
    'Administration keeps a school running. Instructional leadership determines how far it can progress.',
    array['FridayReflection', 'InstructionalLeadership', 'SchoolLeadership', 'AcademicExcellence'],
    (select id from public.articles where slug = 'from-school-administrator-to-instructional-leader'),
    'Administration keeps a school running; instructional leadership helps it improve. A Friday Reflection for school leaders by Venugopal Bere.',
    'approved',
    '2026-10-30 06:00+05:30',
    now()
  ),
  (
    -- Friday 2026-11-06
    'observation-or-inspection',
    'Observation or Inspection?',
    E'When a school leader enters a classroom, what does the teacher experience?\n\n'
    'Anxiety or opportunity?\n\n'
    'Judgement or professional support?\n\n'
    'Inspection or an invitation to improve?\n\n'
    'The answer reveals something important about the school''s professional culture.\n\n'
    'Classroom observations should help educators understand instructional practices, recognise strengths, identify learning challenges and explore opportunities for improvement.\n\n'
    'An observation that merely produces a score may fulfil an administrative requirement.\n\n'
    'An observation that initiates reflection, coaching and meaningful instructional action can contribute to professional growth.',
    'The difference lies not simply in the observation rubric but in the purpose behind its use.',
    'A question for school leaders',
    'After your most recent classroom observation, did the teacher leave the feedback conversation with greater clarity, confidence and a specific direction for improvement?',
    'Enter a classroom not merely to evaluate the teacher who is teaching today, but to help develop the teacher who will teach tomorrow.',
    array['FridayReflection', 'ClassroomObservation', 'InstructionalCoaching', 'TeacherDevelopment'],
    (select id from public.articles where slug = 'classroom-observation-inspection-or-professional-growth'),
    'Does a classroom observation feel like inspection or an invitation to improve? A Friday Reflection for school leaders by Venugopal Bere.',
    'approved',
    '2026-11-06 06:00+05:30',
    now()
  ),
  (
    -- Friday 2026-11-13
    'experience-or-expertise',
    'Experience or Expertise?',
    E'Twenty years of teaching experience can represent twenty years of professional growth.\n\n'
    'It can also represent the repetition of familiar practices for twenty years.\n\n'
    'The difference lies in reflection.\n\n'
    'Every lesson offers an opportunity to learn.\n\n'
    'Every student misconception offers an opportunity to reconsider an explanation.\n\n'
    'Every unsuccessful strategy offers an opportunity to explore a better approach.\n\n'
    'But these opportunities become professionally valuable only when teachers consciously examine their experiences.\n\n'
    'Experience provides the raw material for professional growth. Reflection helps transform it into expertise.',
    'Effective teachers do not merely accumulate years of service. They continually refine their professional judgement.',
    'A question for teachers',
    'What is one teaching practice that you have changed during the past year because you recognised that there was a more effective way to help students learn?',
    'Experience tells us what we have done. Reflection helps us understand what we should do differently.',
    array['FridayReflection', 'ReflectivePractice', 'TeacherExpertise', 'ContinuousProfessionalLearning'],
    (select id from public.articles where slug = 'experience-does-not-automatically-become-expertise'),
    'Twenty years of teaching can mean twenty years of growth, or one year repeated. Reflection makes the difference. A Friday Reflection by Venugopal Bere.',
    'approved',
    '2026-11-13 06:00+05:30',
    now()
  ),
  (
    -- Friday 2026-11-20
    'syllabus-completed-learning-achieved',
    'Syllabus Completed. Learning Achieved?',
    E'The chapter has been taught.\n\n'
    'The exercises have been completed.\n\n'
    'The notebooks have been corrected.\n\n'
    'The syllabus is progressing according to schedule.\n\n'
    'But can students explain what they have learned?\n\n'
    'Can they apply their knowledge in unfamiliar situations?\n\n'
    'Can they solve problems, justify their reasoning and make meaningful connections?\n\n'
    'Completing the syllabus is an important professional responsibility. Ensuring that students develop meaningful understanding is a deeper educational responsibility.\n\n'
    'The two must not be confused.',
    'Competency-based education invites teachers to look beyond the content they have delivered and examine what students are increasingly capable of doing with their learning.',
    'A question for teachers',
    'If your students were given an unfamiliar problem based on the chapter you completed this week, how confidently could they apply their understanding?',
    'The success of a lesson is measured not merely by what the teacher has covered, but by what the learner can demonstrate.',
    array['FridayReflection', 'CompetencyBasedEducation', 'LearningOutcomes', 'MeaningfulLearning'],
    (select id from public.articles where slug = 'from-completing-the-syllabus-to-building-competencies'),
    'Completing the syllabus is not the same as students learning it. A Friday Reflection on competency-based education by Venugopal Bere.',
    'approved',
    '2026-11-20 06:00+05:30',
    now()
  ),
  (
    -- Friday 2026-11-27
    'what-do-marks-really-tell-us',
    'What Do Marks Really Tell Us?',
    E'Two students score 70 marks in the same examination.\n\n'
    'One understands the concepts but makes procedural errors.\n\n'
    'The other remembers the answers but struggles to apply the concepts independently.\n\n'
    'Their marks are identical.\n\n'
    'Their learning needs are different.\n\n'
    'An examination score provides useful information about performance, but it does not necessarily reveal the complete story of learning.\n\n'
    'Effective assessment helps teachers identify misconceptions, recognise strengths, understand learning difficulties and determine appropriate instructional responses.',
    'The most valuable question after an examination is not simply, “How many marks did the student score?” It is, “What does this performance reveal about the student''s learning, and what should happen next?”',
    'A question for educators',
    'When you last evaluated an examination, did the students'' responses influence the way you planned your subsequent lessons?',
    'Marks record performance. Thoughtful assessment reveals possibilities for improvement.',
    array['FridayReflection', 'AssessmentForLearning', 'FormativeAssessment', 'StudentLearning', 'EvidenceInformedTeaching'],
    (select id from public.articles where slug = 'beyond-marks-what-student-assessments-should-reveal'),
    'Two students, the same 70 marks, very different learning needs. A Friday Reflection on assessment for learning by Venugopal Bere.',
    'approved',
    '2026-11-27 06:00+05:30',
    now()
  ),
  (
    -- Friday 2026-12-04
    'when-teachers-learn-together',
    'When Teachers Learn Together',
    E'A teacher discovers an effective instructional strategy.\n\n'
    'Another teacher identifies a recurring student misconception.\n\n'
    'A third develops an innovative assessment task.\n\n'
    'A fourth finds a better way to support struggling learners.\n\n'
    'If these discoveries remain within individual classrooms, their influence remains limited.\n\n'
    'When teachers share, examine, question and refine their practices collaboratively, individual professional insights can become collective instructional capacity.\n\n'
    'However, meaningful collaboration requires more than attending staff meetings or exchanging teaching materials.\n\n'
    'It requires a shared commitment to understanding and improving student learning.',
    'Professional learning communities become powerful when teachers move from discussing what they teach to investigating how students learn.',
    'A question for educators',
    'When was the last time you and your colleagues examined students'' work together, identified a shared learning challenge and collaboratively developed an instructional response?',
    'An effective teacher can transform a classroom. A community of continuously learning teachers can help transform a school.',
    array['FridayReflection', 'ProfessionalLearningCommunities', 'TeacherCollaboration', 'CollectiveLearning', 'SchoolImprovement'],
    (select id from public.articles where slug = 'why-teachers-need-to-learn-together'),
    'When teachers examine student work together, individual insights become collective capacity. A Friday Reflection by Venugopal Bere.',
    'approved',
    '2026-12-04 06:00+05:30',
    now()
  ),
  (
    -- Friday 2026-12-11
    'from-policy-to-practice',
    'From Policy to Practice',
    E'NEP 2020 has articulated an educational vision.\n\n'
    'NCF-SE 2023 has provided a curricular direction.\n\n'
    'Schools have conducted orientation programmes.\n\n'
    'Teachers have attended workshops.\n\n'
    'Institutional documents increasingly reflect the language of educational reform.\n\n'
    'But the most important evidence of transformation is found in classrooms.\n\n'
    'Are students asking meaningful questions?\n\n'
    'Are they explaining their reasoning?\n\n'
    'Are they applying their knowledge?\n\n'
    'Are teachers responding to evidence of learning?\n\n'
    'Are school leaders developing instructional capacity?',
    'Educational reform cannot be sustained through policy awareness, documentation and compliance alone. It requires professional understanding, purposeful implementation, continuous reflection and institutional commitment.',
    'A question for school leaders',
    'If an educational observer visited your school without examining its policy documents, what classroom evidence would demonstrate that NEP 2020 and NCF-SE 2023 are influencing student learning?',
    'Educational transformation begins to acquire meaning when the everyday experience of learning begins to change.',
    array['FridayReflection', 'NEP2020', 'NCFSE2023', 'SchoolLeadership'],
    (select id from public.articles where slug = 'nep-2020-and-ncf-se-2023-closing-the-implementation-gap'),
    'Evidence that NEP 2020 and NCF-SE 2023 are working shows in classrooms, not documents. A Friday Reflection for school leaders by Venugopal Bere.',
    'approved',
    '2026-12-11 06:00+05:30',
    now()
  )
on conflict (slug) do nothing;

alter table public.reflections enable trigger reflections_protocol;
