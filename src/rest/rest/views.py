from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import json, logging, os
from pymongo import MongoClient

mongo_uri = 'mongodb://' + os.environ["MONGO_HOST"] + ':' + os.environ["MONGO_PORT"]
db = MongoClient(mongo_uri)['test_db']

from bson import ObjectId

class TodoListView(APIView):

    def get(self, request):
        todos = []
        try:
            for todo in db.todos.find():
                todo['_id'] = str(todo['_id'])  
                todos.append(todo)
            return Response(todos, status=status.HTTP_200_OK)
        except Exception as e:
            logging.error(f"Error fetching todos: {e}")
            return Response({"error": "Failed to fetch todos"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
    def post(self, request):
        try:
            data = request.data
            description = data.get('description')
            
            if not description:
                return Response({"error": "Description is required"}, status=status.HTTP_400_BAD_REQUEST)

            todo_item = {
                "description": description,
                "completed": False
            }
            
            result = db.todos.insert_one(todo_item)
            
           
            todo_item['_id'] = str(result.inserted_id)
            
            return Response(todo_item, status=status.HTTP_201_CREATED)
        except Exception as e:
            logging.error(f"Error creating todo: {e}")
            return Response({"error": "Failed to create todo"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

