import { Route } from '@angular/router';
import { FirstQuestionRoutes } from "./first-question/first-question.routes";
import { SecondQuestionRoutes } from "./second-question/second-question.routes";
import { ThirdQuestionRoutes } from "./third-question/third-question.routes";
import { FourthQuestionRoutes } from "./fourth-question/fourth-question.routes";

export const QuickQuestionsRoutes: Route[] = [
    {
        path: 'quick-questions',
        children: [
            ...FirstQuestionRoutes,
            ...SecondQuestionRoutes,
            ...ThirdQuestionRoutes,
            ...FourthQuestionRoutes
        ]
    }
];