# Ranked mode QA

Players unlock ranked matches at level 10. Run the checks with 'node --test'.

## Git practice

1. Run 'git init -b main' and 'git status'. Identify the untracked files.
2. Stage the starter files with 'git add README.md ranked.js ranked.test.js'.
3. Inspect 'git diff --staged' and run 'git commit -m "Add ranked mode and initial tests"'.
4. Create a branch with 'git switch -c test/level-10'.
5. Add a test for exactly level 10 in ranked.test.js. Run 'node --test' and 'git diff'.
6. Stage and commit your new test. Switch back with 'git switch main' and run the tests again.
7. Merge with 'git merge test/level-10'. Run the tests again. How did the count change?
