1. Which features looks most predictive?
The features alone dont look as would it be that important, but some special properties of the features look pretty important
This values of the features are the most important ones:
PaymentMethod     Electronic check       0.452854
Contract          Month-to-month         0.427097
InternetService   Fiber optic            0.418928
OnlineSecurity    No   % of churn right                  0.417667
SeniorCitizen     1                      0.416813
TechSupport       No                     0.416355
OnlineBackup      No                     0.399288
DeviceProtection  No                     0.391276

4. Accuracy alone is misleading because at least if you dont compare it to the baseline it could be not better than guessing, or even gust answering 0/1 to all of the questions
More than it, If our main target is it to get biggest precision possible, and to minimize the false-positives, it will be unsuficient, because accuracy alone isnt representative for that. 

5. How do we need to devide, which threshold do we need?
Why do we need this decision making at all?
We need to know, if something has to be done to prevent the customer's churn.
If we will decide he wants to churn, but he isnt, we will probably just encrease the customers loyality by our action
If we will decide to do nothing, but the customer will indeed be willing to churn, we will lose the customer. So we have to sacrifice false positives to false negatives
On the graph I see, that after 0.4 False positives every percent of true positives is way to expencive, so I would say, 40% of flase positives are statsfying
We also should tend to encrease the Recall, even if it will mean to sacrifice the Precision. I would say 0.8 Is enounght, with the precision of ~45%

6. The biggest odds are seen in following features:
10	cat__InternetService_Fiber optic	1.180666	3.256541
2	num__TotalCharges	0.527772	1.695151
28	cat__PaymentMethod_Electronic check	0.392775	1.481085
21	cat__StreamingTV_Yes	0.374831	1.454745
26	cat__PaperlessBilling_Yes	0.374218	1.453853
The odds of chrn if you get Internet Service Fiber Optic is 3.5 times bigger than usuall. It means something really bad happend in the Fiber Optic Service, probabillity that it is companys fault is really hight
also, the bigger the ammpunt of total charges the bigger is the probability of churn,
paperless billling stramingTv and Payment by electronic check make the oddes bigger by approx. 1.5 times.

7. Recall got indeed bigger, but the accuracy got as small as the baseline accuracy, it is not a problem, because we guessed roughtly 80% of churn right




####
Basic model:
Pretrained Model Evaluation:
Confusion Matrix:
[[918 117]
 [170 204]]

Classification Report:
              precision    recall  f1-score   support

           0       0.84      0.89      0.86      1035
           1       0.64      0.55      0.59       374

    accuracy                           0.80      1409
   macro avg       0.74      0.72      0.73      1409
weighted avg       0.79      0.80      0.79      1409

Accuracy: 0.7963
Precision: 0.6355
Recall: 0.5455
F1 Score: 0.5871
ROC AUC Score: 0.8392

//

0.25 Threshold

Confusion Matrix:
[[2992 1147]
 [ 288 1207]]

Classification Report:
              precision    recall  f1-score   support

           0       0.91      0.72      0.81      4139
           1       0.51      0.81      0.63      1495

    accuracy                           0.75      5634
   macro avg       0.71      0.77      0.72      5634
weighted avg       0.81      0.75      0.76      5634

Accuracy: 0.7453
Precision: 0.5127
Recall: 0.8074
F1 Score: 0.6272
ROC AUC Score: 0.8442