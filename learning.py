import os
import pandas as pd
import numpy as np
import datetime
temp = r'vocab/camp_2026_1000'
df = pd.read_csv(temp, delimiter=';',index_col = False).drop_duplicates()
# no_of_wrds = df.word.count()
rows = [row for _,row in df.iterrows()]
df2 = pd.read_parquet(r'C:\Users\LENOVO\Documents\VCB\data.parquet')
cols = df2.columns.to_list()
import random
import pandas as pd
from random import choice as rdc
from random import sample as sp
from IPython.display import clear_output
i = 0
cur = {}
fixed_ans = [1,2,3,4]
def writing(file='dict1.csv',type=1,option='Input',df=pd.DataFrame(),n=2):
    if option == 'Input':
        df_ = pd.read_csv(file,delimiter=';',index_col = False).drop_duplicates()
    else:
        df_ = df
    dicts = {row.word : [row.meaning,row.usage,row.type] for _,row in df_.iterrows()}
    words = df_.word.to_list()*n
    if type == 1:
        while len(words) > 0:
            clear_output(wait=True)
            w = rdc(words)
            Input = f"({dicts.get(w)[2]}) {dicts.get(w)[0]} : "
            if input(Input) == w:
                words.remove(w)
                if len(words) != 0:
                    print(f'Correct! {len(words)}/{len(set(words))}')
                else:
                    print('Congratulations!')
            else:
                words.append(w)
                print(f'Wrong, it must be "{w}"! {len(words)}/{len(set(words))}')
                
def MChoices(file='dict1.csv',type=1,option='Input',df=pd.DataFrame(),n=2):
    if option == 'Input':
        df_ = pd.read_csv(file,delimiter=';',index_col = False).drop_duplicates()
    else:
        df_ = df
    dicts = {row.word : [row.meaning,row.usage,row.type] for _,row in df_.iterrows()}
    init_m = [row.meaning for _, row in df_.iterrows()]
    words = df_.word.to_list()*n
    if type == 1:
        while len(words) > 0:
            #print(f'Correct! {len(words)}/{len(set(words))}\n=========')
            #clear_output()
            w = rdc(words)
            print(w)
            temp_m = init_m.copy()
            temp_m.remove(dicts[w][0])
            temp_ans = sp(temp_m,3)
            temp_ans.append(dicts[w][0])
            random.shuffle(temp_ans)
            for i in range(4):
                print(fixed_ans[i],': ',temp_ans[i])
            Input = f"Your answer is : "
            number = int(input(Input)) - 1
            if temp_ans[number] == dicts[w][0]:
                words.remove(w)
                if len(words) != 0:
                    print(f'Correct! {len(words)}/{len(set(words))}')
                else:
                    print('Congratulations!')
writing(file = 'vocab/camp_2026_1000', n=3)