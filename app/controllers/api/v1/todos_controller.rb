class Api::V1::TodosController < ApplicationController
  def index
    render json: Todo.order(created_at: :desc)
  end

  def show
    render json: Todo.find(params[:id])
  end

  def create
    todo = Todo.new(todo_params)
    if todo.save
      render json: todo
    else
      render json: { errors: todo.errors }, status: :unprocessable_content
    end
  end

  def update
    todo = Todo.find(params[:id])
    if todo.update(todo_params)
      render json: todo
    else
      render json: { errors: todo.errors }, status: :unprocessable_content
    end
  end

  def destroy
    todo = Todo.find(params[:id])
    todo.destroy!
    render json: { message: '削除しました。' }, status: :ok
  end

  def destroy_all
    Todo.destroy_all
    head :no_content
  end

  private

  def todo_params
    params.expect(todo: %i[name is_completed])
  end
end
