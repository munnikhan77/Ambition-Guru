<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\SoftDeletes;
use Plank\Mediable\Mediable;

class  StudentSpeak extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener, Mediable;

    protected static function boot()
    {
        parent::boot();

         static::creating(function ($student) {
            $student->slug = Str::slug($student->student_name);
        });

        static::updating(function ($student) {
            $student->slug = Str::slug($student->student_name);
        });
    }


    public static function getColumns(): array
    {
        return [
            [
                'name' => 'sn',
                'label' => 'SN',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'student_name',
                'label' => 'Student Name',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'program',
                'label' => 'Program',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'description',
                'label' => 'Description',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
               [
                'name' => 'status',
                'label' => 'Status',
                'align' => 'left',
                'type' => 'boolean',
                'sortable' => false,
            ],
        ];
    }

    public static function getFields(): array
    {
        return [
            [
                'name' => 'student_name',
                'label' => 'Student Name',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'program',
                'label' => 'Program',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
            [
                'name' => 'description',
                'label' => 'Description',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => false,
                ],
            ],
    
            [
                'name' => 'upload',
                'label' => 'Video',
                'type' => 'upload',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'status',
                'label' => 'Status',
                'type' => 'switch',
                'true_value' => 1,
                'false_value' => 0,
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules'      => [
                    'boolean',
                    'required' => false,
                ],
            ],
        ];
    }

    public static function getTableMetas(): array
    {
        return [
            'add_button' => true,
            'refresh_button' => true,
            'export_button' => true,
            'filter_button' => true,
        ];
    }

    public static function getFilters(): array
    {
        return [
            [
                'name' => '',
                'column' => '',
                'type' => 'text',
                'relation' => 'where',
                'dense' => true,
                'label' => '',
                'wrapper' => [
                    'class' => 'col-3',
                ],
            ],
        ];
    }

    protected $fillable = ['student_name', 'program', 'description', 'published_at', 'slug' , 'extra', 'status'];

    protected $casts = [
        'extra' => 'array',
        'status' => 'integer',
    ];

    public function setStatusAttribute($value): void
    {
        $this->attributes['status'] = filter_var($value, FILTER_VALIDATE_BOOLEAN);
    }

    public function scopeActiveStudentSpeaks($query)
    {
        return $query->where('status', 1);
    }
}
