#include <stdio.h>

int main()
{
    int marks[5];
    int total = 0;
    int i;

    printf("Enter Five Subject Marks\n");

    for (i = 0; i < 5; i++)
    {
        printf("Subject %d: ", i + 1);
        scanf("%d", &marks[i]);

        total += marks[i];
    }

    printf("\n----- STUDENT RESULT -----\n");

    for (i = 0; i < 5; i++)
    {
        printf("Subject %d Mark = %d\n", i + 1, marks[i]);
    }

    printf("--------------------------\n");
    printf("Total Marks = %d\n", total);
    printf("Average = %.2f\n", total / 5.0);

    return 0;
}