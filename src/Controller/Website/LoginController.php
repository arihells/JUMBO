<?php

namespace JUMBO\Controller\Website;

use Sensio\Bundle\FrameworkExtraBundle\Configuration\Cache;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

/**
 * @Route(
 *      schemes         = {"http|https"}
 * )
 * @Cache(
 *      maxage          = "0",
 *      smaxage         = "0",
 *      expires         = "now",
 *      public          = false
 * )
 */
class LoginController extends AbstractWebsiteController
{
    /**
     * @Route(
     *      path          = "/login",
     *      name          = "login",
     *      methods       = {"GET"}
     * )
     */
    public function login(Request $request)
    {
        return $this->renderJUMBO('pages/login/login.html.twig');
    }

    /**
     * @Route(
     *      path          = "/recover/password",
     *      name          = "recoverPassword",
     *      methods       = {"GET"}
     * )
     */
    public function recoverPassword(Request $request)
    {
        return $this->renderJUMBO('pages/login/recover-password.html.twig');
    }
}
