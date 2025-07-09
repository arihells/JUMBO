<?php

namespace JUMBO\Controller\Website;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController as Controller;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

abstract class AbstractWebsiteController extends Controller {

    /**
     * @var array
     */
    protected $data = [];

    /**
     * Constructor
     */
    public function __construct(){

    }

    public function renderJUMBO($templateName, $module = "website")
    {
        $response = $this->render("{$module}/{$templateName}", $this->data);
        
        return $response;
    }
}
